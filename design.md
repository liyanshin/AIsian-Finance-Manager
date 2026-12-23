# Money Boss AI — Frontend Design & Architecture System (`design.md`)

This document provides a comprehensive technical and UI/UX design compilation of the **Money Boss AI** application, synthesizing all primary frontend screens, layout components, design tokens, responsive typography, and state flows.

---

## Table of Contents
1. [Design Tokens, Typography & Global Styles (`index.css`)](#1-design-tokens-typography--global-styles-indexcss)
2. [Authentication & Landing Flow (`SplashAuth.tsx`)](#2-authentication--landing-flow-splashauthtsx)
3. [Multi-Step Onboarding Architecture (`OnboardingFlow.tsx`)](#3-multi-step-onboarding-architecture-onboardingflowtsx)
4. [Multi-Currency Selector (`CurrencySelectScreen.tsx`)](#4-multi-currency-selector-currencyselectscreentsx)
5. [Primary HUD Dashboard (`HomeDashboard.tsx`)](#5-primary-hud-dashboard-homedashboardtsx)
6. [Ledger & Transaction Engine (`RecordsManager.tsx`)](#6-ledger--transaction-engine-recordsmanagertsx)
7. [Budgets & Target Goals Manager (`BudgetsGoalsScreen.tsx`)](#7-budgets--target-goals-manager-budgetsgoalsscreentsx)
8. [Financial Analytics & Visualizer (`AnalyticsScreen.tsx`)](#8-financial-analytics--visualizer-analyticsscreentsx)
9. [AI Money Coach & Live Voice Interface (`AiCoachScreen.tsx`)](#9-ai-money-coach--live-voice-interface-aicoachscreentsx)
10. [Real-Time Spending Reaction HUD (`SpendingReactionPopup.tsx`)](#10-real-time-spending-reaction-hud-spendingreactionpopuptsx)
11. [Gamification & Rewards Engine (`RewardsScreen.tsx`)](#11-gamification--rewards-engine-rewardsscreentsx)
12. [Global Anonymized Leaderboard (`LeaderboardScreen.tsx`)](#12-global-anonymized-leaderboard-leaderboardscreentsx)
13. [Profile, Settings & Avatar Management (`ProfileScreen.tsx`)](#13-profile-settings--avatar-management-profilescreentsx)
14. [Mentor Character Cards & Dossier Modal (`MentorCard.tsx` & `MentorInfoModal.tsx`)](#14-mentor-character-cards--dossier-modal-mentorcardtsx--mentorinfomodaltsx)
15. [Floating Glass Navigation Bar (`BottomNav.tsx`)](#15-floating-glass-navigation-bar-bottomnavtsx)

---

## 1. Design Tokens, Typography & Global Styles (`index.css`)

### Visual Archetype: Cyberpunk High-Contrast Dark Fintech
- **Primary Canvas Background**: `#000000` (Pure deep black) with neutral dark surfaces (`#080808` to `#161616`).
- **Signature Brand Accent**: Royal Neon Violet (`#7B2EFF` / `rgba(123,46,255,1)`), vibrant fuchsia (`#D946EF`), and electric indigo.
- **Semantic Indicators**:
  - Positive/Safe: Emerald Green (`#10B981`)
  - Warning/Threshold: Warm Amber (`#F59E0B`)
  - Danger/Breach: Crimson Rose (`#EF4444`)
- **Typography Stack**:
  - Display/Headings: `Space Grotesk`, `sans-serif`
  - Body/Data: `Inter`, `sans-serif`
  - Monospace Numerics: `JetBrains Mono`, `monospace`
- **Key CSS Animations & Utilities**:
  - `fadeIn` / `scaleIn` / `slideUp` for buttery screen transitions.
  - `no-scrollbar` cross-browser utility for smooth horizontal & vertical scrolling.
  - Custom scrollbar styling with translucent violet thumbs and deep black tracks.

---

## 2. Authentication & Landing Flow (`SplashAuth.tsx`)

### Architecture & Capabilities:
- **Phase Transition**: Dynamic timer that triggers from the branded Splash screen (`splash`) with neon glowing logo to the unified Authentication screen (`auth`).
- **Dual Mode (Sign In / Sign Up)**: Responsive tab switcher managing state between new account creation and existing user login.
- **Direct Demo Bypass**: "Quick Demo Preview Mode" button allowing hackathon evaluators to jump immediately into onboarding with pre-loaded mock state.
- **Social Login Badges**: Integrated OAuth provider slots (Google, Apple) with backdrop-blurred card structures.

---

## 3. Multi-Step Onboarding Architecture (`OnboardingFlow.tsx`)

### Flow Structure:
1. **Step 1 — Monthly Income & Currency Setup (`ob1`)**:
   - Currency selection pills (USD `$`, INR `₹`, EUR `€`, GBP `£`, JPY `¥`, CAD `$`, AUD `$`, AED `د.إ`, SGD `$`).
   - Dynamic monthly take-home salary input with instant real-time currency symbol formatting.
2. **Step 2 — Financial Archetype Profile (`ob2`)**:
   - Persona selection cards (e.g., Student, Fresh Graduate, Freelancer, Working Professional) determining baseline savings targets.
3. **Step 3 — 4-Archetype Mentor Selection (`ob3`)**:
   - Interactive carousel displaying the 4 distinctive AI financial personalities with real-time audio sample previews and behavioral dossiers.

---

## 4. Multi-Currency Selector (`CurrencySelectScreen.tsx`)

### System Specification:
- **Currency Grid**: Comprehensive support for global currencies with native symbols, standard 3-letter ISO codes, flag icons, and full currency names.
- **Live State Synchronization**: Immediately updates all app calculations (balance, category allocations, pocket money, KP conversions) across every view.
- **Search & Filter**: Fast input filter allowing users to search by country name, currency name, or symbol.

---

## 5. Primary HUD Dashboard (`HomeDashboard.tsx`)

### Core Functional Modules:
- **Header HUD**:
  - Displays user avatar, active level rank, active streak pill (`🔥 7-Day Streak`), and Kinetic Points counter (`⚡ KP`).
  - Active Currency Switcher trigger button.
- **Pocket Money Progress Dial**:
  - Live circular/linear progress bar displaying remaining spendable pocket money vs. monthly ceiling.
  - Color transitions dynamically from Neon Green (>50%) to Amber (20%-50%) to Glowing Red (<20%).
- **Active Mentor Live Widget**:
  - Dynamic avatar with status badge.
  - Contextual AI speech bubble providing actionable real-time commentary based on current remaining budget.
- **Quick Action Bar**:
  - Fast-action buttons: "+ Add Record", "Ask AI Coach", "Budget Goals", "Analytics".
- **Category Spending Meters**:
  - Real-time progress bars for essential categories (Food, Transit, Shopping, Bills, Entertainment).

---

## 6. Ledger & Transaction Engine (`RecordsManager.tsx`)

### Capabilities:
- **Add Transaction Modal**:
  - Expense/Income toggle.
  - Custom amount input with automatic currency prefix.
  - Smart category selector with custom icon tags.
  - Quick date and merchant note fields.
- **Real-Time Spending Interceptor**:
  - When an expense is submitted, the transaction engine checks remaining category budget and triggers `SpendingReactionPopup` with mentor-specific commentary and KP multipliers.
- **Filterable Transaction List**:
  - Category filters (All, Food, Transport, Utilities, Entertainment).
  - Search by note, merchant, or date.
  - Swipe/button to delete or edit records.

---

## 7. Budgets & Target Goals Manager (`BudgetsGoalsScreen.tsx`)

### Capabilities:
- **50/30/20 Smart Rule Allocator**:
  - Visual distribution of Needs (50%), Wants (30%), and Savings/Investments (20%).
- **Custom Category Budget Sliders**:
  - Allows precise adjustment of category limits with live percentage calculations.
- **Savings Goals Vault**:
  - Goal creation (e.g., "Emergency Fund", "New Laptop", "Europe Vacation").
  - Target amount, target date, and deposit progress bar with remaining amount needed.

---

## 8. Financial Analytics & Visualizer (`AnalyticsScreen.tsx`)

### Visual Charts & Metrics:
- **Weekly & Monthly Trend Graphs**:
  - High-contrast bar & line charts visualizing day-by-day cash outflows.
- **Category Donut Breakdown**:
  - Visual proportion of spending by category with percentage tags and color legends.
- **Savings Rate & Velocity Metric**:
  - Calculates savings rate percentage (`(Income - Expenses) / Income * 100`) and compares against previous periods.
- **AI-Powered Spending Diagnostics**:
  - Automated bullet-point insights flagging high-frequency spend days and over-budget risk categories.

---

## 9. AI Money Coach & Live Voice Interface (`AiCoachScreen.tsx`)

### Features & Implementation:
- **Secure Backend Integration**: Proxies requests through `/api/ai-coach` to prevent client-side API key leakage.
- **Live Context Injection**: Automatically feeds current balance, category budgets, savings goals, streak, and KP into Gemini context.
- **Personality Mode Toggle**:
  - **🎭 Mentor Voice**: AI responds strictly in the behavioral persona of the selected character.
  - **👔 Neutral Mode**: Standard professional financial advisory tone.
- **Speech Recognition (STT)**: Web Speech API integration allowing users to tap the mic and speak financial queries.
- **Speech Synthesis (TTS)**: Automatic voice readback with mentor-customized pitch and rate adjustments.
- **Quick-Prompt Suggestions**: One-tap suggestion chips (e.g., "How much can I spend today?", "Review my spending this week").

---

## 10. Real-Time Spending Reaction HUD (`SpendingReactionPopup.tsx`)

### Interceptor Mechanics:
- **Trigger**: Fires immediately after any manual expense entry or simulated payment.
- **Evaluator Logic**:
  - `status: 'good'` (< 70% category budget consumed): Positive cheer, bonus KP reward.
  - `status: 'warn'` (70% - 99% consumed): Cautionary alert, mentor raises eyebrow.
  - `status: 'over'` (> 100% budget breach): Severe penalty alert, KP deduction or multiplier reset.
- **Display Matrix**:
  - Animated character avatar with reactive emoji overlay.
  - Tailored one-liner quote based on mentor personality.
  - Key metrics: Category remaining, days left in billing cycle, KP impact, multiplier status.

---

## 11. Gamification & Rewards Engine (`RewardsScreen.tsx`)

### Core Game Mechanics:
- **Kinetic Points (KP)**: Core reward currency earned through disciplined logging, staying under budget, and hitting streaks.
- **Multiplier Engine**: 1.0x to 3.0x multiplier boosting KP gains; penalized on severe overspending.
- **Streak Tracker**:
  - 🔥 No-Overspend Streak.
  - ⚡ Daily Logging Streak.
- **Reward Shop**:
  - Unlockable digital cosmetics, custom neon UI themes, mentor sound packs, and exclusive investor badges purchasable via KP.
- **Achievements Matrix**:
  - Unlockable badges (e.g., "First Step", "Discipline Master", "Budget Ninja", "Iron Will").

---

## 12. Global Anonymized Leaderboard (`LeaderboardScreen.tsx`)

### Competitive Social Elements:
- **Pinned User Position**: Sticky banner showing user's current global ranking, score, streak, and percentage saved.
- **Top 3 Podium Styling**: Custom gold (`🥇`), silver (`🥈`), and bronze (`🥉`) glowing rank badges.
- **Anonymized Peer Metrics**: Displays peer avatars, badges, savings percentage, and score.

---

## 13. Profile, Settings & Avatar Management (`ProfileScreen.tsx`)

### User Control Center:
- **Active Mentor Switcher**: Direct route to swap financial mentors at any point.
- **Custom Character Images Host**: Allows users to paste direct image URLs (from free image hosting services) to customize mentor portraits.
- **Base Currency Manager**: Quick access to switch between 10+ global fiat currencies.
- **Security Controls**: Biometric unlock toggle, push notification preferences, dark theme configuration.

---

## 14. Mentor Character Cards & Dossier Modal (`MentorCard.tsx` & `MentorInfoModal.tsx`)

### The 4 Financial Mentors:
1. **Aryan Sharma — "The Strict Elder Brother"**:
   - *Personality*: Direct, tough love, high discipline, witty roasts.
   - *Difficulty*: High (`★★★☆☆`).
   - *Penalty*: Heavy KP penalty on discretionary overspend.
2. **Ananya Verma — "The Encouraging Sister"**:
   - *Personality*: Positive, supportive, habit-focused, forgiving.
   - *Difficulty*: Moderate (`★★☆☆☆`).
   - *Penalty*: Low penalty, gentle warnings.
3. **Rajesh Sharma — "The Wise Father"**:
   - *Personality*: Conservative, long-term investor, risk-averse.
   - *Difficulty*: High (`★★★★☆`).
   - *Penalty*: Multiplier reductions on non-essential breaches.
4. **Sunita Sharma — "The Savage Mother"**:
   - *Personality*: Extreme discipline, zero tolerance for food delivery/impulse buys.
   - *Difficulty*: Master (`★★★★★`).
   - *Penalty*: Multiplier reset to 1.0x on budget breach.

### Dossier Modal Features:
- Comprehensive behavioral breakdown.
- Spending rule matrix & penalty documentation.
- Live audio/quote sample previews for Good, Warn, and Overspend scenarios.

---

## 15. Floating Glass Navigation Bar (`BottomNav.tsx`)

### Navigation Architecture:
- **Persistent Floating Dock**: High-contrast glassmorphic bar docked to the bottom with active neon violet indicator pills.
- **5 Core Tabs**:
  1. `home` — HUD Dashboard
  2. `budgets` — Budgets & Goals
  3. `rewards` — KP Shop & Badges
  4. `ai-coach` — Gemini Voice Financial Coach
  5. `leaderboard` — Global Rankings
- **Route Guarding**: Automatically hides on splash screen, authentication screen, and onboarding walkthroughs.
