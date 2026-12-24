import express, { Request, Response, NextFunction } from "express";
import path from "path";
import fs from "fs";
import { createServer as createViteServer } from "vite";
import { GoogleGenAI } from "@google/genai";
import dotenv from "dotenv";

dotenv.config();

const MAX_MESSAGE_LENGTH = 1000;
const MAX_FIELD_LENGTH = 120;

function sanitizeText(value: unknown, maxLen: number, fallback = ""): string {
  if (typeof value !== "string") return fallback;
  return value.replace(/[\r\n]+/g, " ").trim().slice(0, maxLen) || fallback;
}

function sanitizeNumber(value: unknown, fallback = 0): number {
  const num = Number(value);
  if (!Number.isFinite(num)) return fallback;
  return Math.max(-1e12, Math.min(1e12, num));
}

function extractInteractionText(interaction: any): string {
  if (!interaction) return "";
  if (typeof interaction.output_text === "string" && interaction.output_text.trim()) {
    return interaction.output_text.trim();
  }
  const outputs = Array.isArray(interaction.outputs) ? interaction.outputs : [];
  for (let i = outputs.length - 1; i >= 0; i--) {
    const out = outputs[i];
    if (out && typeof out.text === "string" && out.text.trim()) {
      return out.text.trim();
    }
  }
  const textParts: string[] = [];
  for (const out of outputs) {
    if (out?.type === "text" && typeof out.text === "string") {
      textParts.push(out.text);
    }
  }
  return textParts.join("\n").trim();
}

async function startServer() {
  const app = express();
  const PORT = Number(process.env.PORT) || 3000;
  const isProduction = process.env.NODE_ENV === "production";

  app.disable("x-powered-by");
  app.use(express.json({ limit: "100kb" }));

  // Basic safe response headers (omit X-Frame-Options to remain iframe-embeddable)
  app.use((_req: Request, res: Response, next: NextFunction) => {
    res.setHeader("X-Content-Type-Options", "nosniff");
    res.setHeader("Referrer-Policy", "strict-origin-when-cross-origin");
    next();
  });

  // Health / readiness check for Cloud Run and hosting probes
  app.get("/api/health", (_req: Request, res: Response) => {
    res.status(200).json({
      status: "ok",
      service: "aisian-finance-manager",
      aiConfigured: Boolean(process.env.GEMINI_API_KEY),
    });
  });

  // Initialize Gemini AI SDK when key is available
  const getAiClient = () => {
    const apiKey = process.env.GEMINI_API_KEY;
    if (!apiKey) return null;
    return new GoogleGenAI({
      apiKey,
      httpOptions: {
        headers: {
          "User-Agent": "aistudio-build",
        },
      },
    });
  };

  // AI Money Coach Endpoint
  app.post("/api/ai-coach", async (req: Request, res: Response) => {
    const body = req.body;
    if (!body || typeof body !== "object") {
      res.status(400).json({ error: "Invalid request payload." });
      return;
    }

    const message = typeof body.message === "string" ? body.message.trim() : "";
    if (!message) {
      res.status(400).json({ error: "Please enter a question for the AI Coach." });
      return;
    }
    if (message.length > MAX_MESSAGE_LENGTH) {
      res.status(400).json({ error: `Message must be under ${MAX_MESSAGE_LENGTH} characters.` });
      return;
    }

    const ai = getAiClient();
    if (!ai) {
      res.status(503).json({
        error: "AI Coach service is not configured yet. Please set GEMINI_API_KEY in your environment secrets.",
      });
      return;
    }

    const mentor = body.mentor && typeof body.mentor === "object" ? body.mentor : {};
    const userData = body.userData && typeof body.userData === "object" ? body.userData : {};
    const tone = body.tone === "neutral" ? "neutral" : "mentor";

    const mentorName = sanitizeText(mentor.name, 40, "Father");
    const mentorPersonality = sanitizeText(mentor.personality, MAX_FIELD_LENGTH, "Calm, serious, disciplined");
    const mentorQuote = sanitizeText(mentor.quote, MAX_FIELD_LENGTH, "Discipline beats impulse.");

    const currency = sanitizeText(userData.currency, 10, "$");
    const balance = sanitizeNumber(userData.balance, 0);
    const pmLeft = sanitizeNumber(userData.pmLeft, 0);
    const pmTotal = sanitizeNumber(userData.pmTotal, 0);
    const goalTitle = sanitizeText(userData.goalTitle, MAX_FIELD_LENGTH, "Primary Savings Goal");
    const goalProgress = Math.max(0, Math.min(100, Math.round(sanitizeNumber(userData.goalProgress, 0))));
    const kp = Math.max(-1000000, Math.min(10000000, Math.round(sanitizeNumber(userData.kp, 0))));
    const multiplier = Math.max(1, Math.min(10, sanitizeNumber(userData.multiplier, 1)));
    const streak = Math.max(0, Math.round(sanitizeNumber(userData.streak, 0)));
    const topCategory = sanitizeText(userData.topCategory, 60, "");

    const systemInstruction = `
You are the AI Money Coach inside the "AIsian Finance Manager" personal finance web application.
You speak directly to the user about their actual financial figures below.

Mentor Context:
- Mentor Name: ${mentorName}
- Personality: ${mentorPersonality}
- Mode: ${
      tone === "mentor"
        ? `Respond in character as ${mentorName} using their tone and discipline style without being abusive.`
        : "Neutral, concise, encouraging financial coach tone."
    }
- Signature Quote: "${mentorQuote}"

User's Live Financial Snapshot:
- Currency Symbol: ${currency}
- Net Wallet Balance: ${currency}${balance.toLocaleString()}
- Remaining Pocket Budget: ${currency}${pmLeft.toLocaleString()} of ${currency}${pmTotal.toLocaleString()}
- Primary Goal: ${goalTitle} (${goalProgress}% funded)
- Top Spending Category: ${topCategory || "Not yet specified"}
- Pocketmoney coins: ${kp} PMs (${multiplier.toFixed(1)}x multiplier)${kp <= 0 ? " [CRITICAL: BALANCE AT OR BELOW ZERO — nag the user to control spending!]" : ""}
- Discipline Streak: ${streak} days

Guidelines:
1. Reference the user's real numbers directly using "${currency}" and "PM" / "PMs" (Pocketmoney coins).
2. Keep replies crisp (2-4 sentences, plain text only, no markdown headers).
3. Offer one concrete, practical action they can take today.${kp <= 0 ? "\n4. Their Pocketmoney coins (PMs) have hit 0 or gone negative — firmly nag them in character to control their spending immediately." : ""}
${kp <= 0 ? "5." : "4."} Stay safe and practical — do not claim to execute real bank transfers or give licensed investment advice.
`.trim();

    try {
      const interaction = await ai.interactions.create({
        model: "gemini-helium",
        input: message,
        system_instruction: systemInstruction,
        store: false,
        generation_config: {
          temperature: tone === "mentor" ? 0.75 : 0.4,
        },
      });

      const replyText = extractInteractionText(interaction);
      if (!replyText) {
        res.status(502).json({ error: "AI Coach returned an empty response. Please try again." });
        return;
      }

      res.json({ reply: replyText });
    } catch (error: any) {
      console.error("AI Coach API Error:", error?.message || error);
      res.status(502).json({
        error: "Unable to reach the AI Coach right now. Please try again in a moment.",
      });
    }
  });

  // Unknown API route handler
  app.all("/api/*", (_req: Request, res: Response) => {
    res.status(404).json({ error: "API route not found." });
  });

  // Vite middleware in development; static bundle serving in production
  if (!isProduction) {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), "dist");
    const indexPath = path.join(distPath, "index.html");

    if (!fs.existsSync(indexPath)) {
      console.warn("Warning: dist/index.html not found. Run `npm run build` before starting in production.");
    }

    app.use(express.static(distPath, { maxAge: "1d", index: false }));
    app.get("*", (_req: Request, res: Response) => {
      if (fs.existsSync(indexPath)) {
        res.sendFile(indexPath);
      } else {
        res.status(503).send("Application build not found. Please rebuild and redeploy.");
      }
    });
  }

  // Global error handler
  app.use((err: any, _req: Request, res: Response, _next: NextFunction) => {
    if (err?.type === "entity.parse.failed") {
      res.status(400).json({ error: "Malformed JSON request body." });
      return;
    }
    console.error("Unhandled server error:", err?.message || err);
    res.status(500).json({ error: "Internal server error." });
  });

  const server = app.listen(PORT, "0.0.0.0", () => {
    console.log(`AIsian Finance Manager server running on http://0.0.0.0:${PORT}`);
  });

  // Graceful shutdown for Cloud Run / container restarts
  const shutdown = () => {
    server.close(() => {
      process.exit(0);
    });
  };
  process.on("SIGTERM", shutdown);
  process.on("SIGINT", shutdown);
}

startServer().catch((err) => {
  console.error("Failed to start server:", err);
  process.exit(1);
});
