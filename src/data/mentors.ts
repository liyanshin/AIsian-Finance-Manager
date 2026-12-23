import { Mentor } from '../types';
const brotherImg = 'https://i.ibb.co/Ngzq0Lp5/bro-1-1.png';
const sisterImg = 'https://i.ibb.co/ch8Fr5w5/sis-1.png';
const fatherImg = 'https://i.ibb.co/bj73hpf7/papa-1.png';
const motherImg = 'https://i.ibb.co/C3Rc7kQh/mom-1.png';

export const MENTORS: Record<number, Mentor> = {
  1: {
    id: 1,
    name: 'Brother',
    diff: 'Easy',
    diffStars: '★☆☆☆',
    personality: 'Supportive, relaxed, encouraging',
    quote: 'Small savings become big wins.',
    avatarImage: brotherImg,
    avatarFallbackEmoji: '😎',
    themeClass: 'm1',
    color: '#8B5CF6',
    rewardKP: 50,
    rewardMult: 0.1,
    penaltyKP: 0,
    penaltyMult: 0,
    maxMult: 2.0,
    rules: [
      'Sends a gentle nudge before you exceed a category limit.',
      'No category locks or harsh penalties — pure encouragement mode.',
      'Great for beginners or relaxed budgeters.'
    ],
    lines: {
      good: 'Small savings add up — proud of you! Keep the momentum going.',
      warn: 'Hey, you are getting close to your category limit. Take it easy on the next buy.',
      over: 'It is okay! We overspent a little, and tomorrow is a fresh start. Just stay mindful.'
    },
    behaviorDetails: {
      overview:
        'Brother is your relaxed financial buddy. He celebrates every positive action and gently reminds you when you are spending quickly.',
      spendingRules: [
        'Warning triggered at 75% category budget limit.',
        'Zero penalties for overspending.',
        'Continuous multiplier boost as long as you log expenses.'
      ],
      rewardsExplanation:
        '+50 Kinetic Points (KP) per disciplined expense + 0.1x multiplier growth up to 2.0x maximum.',
      penaltiesExplanation: 'No points or multiplier losses on overspend.'
    }
  },
  2: {
    id: 2,
    name: 'Sister',
    diff: 'Medium',
    diffStars: '★★☆☆',
    personality: 'Sassy, teasing, sharp',
    quote: 'Boba again? Bold choice.',
    avatarImage: sisterImg,
    avatarFallbackEmoji: '😏',
    themeClass: 'm2',
    color: '#C026D3',
    rewardKP: 50,
    rewardMult: 0.1,
    penaltyKP: 0,
    penaltyMult: 0.1,
    maxMult: 3.0,
    rules: [
      'Warning pop-ups before a category reaches its limit.',
      'Witty and teasing comments on every flagged expense.',
      '-0.1x multiplier penalty when overspending.'
    ],
    lines: {
      good: 'Okay, not bad. Look at you actually saving money for once.',
      warn: 'Boba again? Bold choice. That is your warning for today — do not test me.',
      over: 'Seriously? I warned you. Step away from the checkout button and check your budget.'
    },
    behaviorDetails: {
      overview:
        'Sister gives tough love. She uses witty teasing and clear category warnings to stop impulse buys before they derail your wallet.',
      spendingRules: [
        'Warning pops up at 75% category limit.',
        'Flagged red at 100% spend.',
        'Multiplier drop when overspending.'
      ],
      rewardsExplanation: '+50 KP + 0.1x multiplier increase up to 3.0x max.',
      penaltiesExplanation: '-0.1x multiplier deduction on overspend.'
    }
  },
  3: {
    id: 3,
    name: 'Father',
    diff: 'Hard',
    diffStars: '★★★☆',
    personality: 'Calm, serious, disciplined',
    quote: 'Discipline beats impulse.',
    avatarImage: fatherImg,
    avatarFallbackEmoji: '🧐',
    themeClass: 'm3',
    color: '#6366F1',
    rewardKP: 50,
    rewardMult: 0.2,
    penaltyKP: 10,
    penaltyMult: 0.1,
    maxMult: 4.0,
    rules: [
      'One strict warning before a category is flagged red.',
      'Direct, disciplined commentary on every transaction.',
      '-10 KP and -0.1x multiplier penalty on overspend.'
    ],
    lines: {
      good: 'Transaction recorded. Discipline beats impulse. Stay focused on your goal.',
      warn: 'Warning: you are approaching your category limit. Protect long-term stability.',
      over: 'Category budget breached. Unnecessary spending compromises future security. Penalties applied.'
    },
    behaviorDetails: {
      overview:
        'Father demands focus and structure. He treats budget limits like firm commitments and rewards consistent discipline generously.',
      spendingRules: [
        'Strict warning at 75% category capacity.',
        'Immediate red flag on 100% threshold.',
        'Daily accountability check recommended.'
      ],
      rewardsExplanation: '+50 KP + 0.2x fast multiplier growth up to 4.0x max.',
      penaltiesExplanation: '-10 KP deduction and -0.1x multiplier drop per overspend.'
    }
  },
  4: {
    id: 4,
    name: 'Mother',
    diff: 'Extreme',
    diffStars: '★★★★',
    personality: 'Uncompromising, guilt-trip master, strict',
    quote: "I didn't raise you to buy this.",
    avatarImage: motherImg,
    avatarFallbackEmoji: '🤦‍♀️',
    themeClass: 'm4',
    color: '#E11D48',
    rewardKP: 70,
    rewardMult: 0.25,
    penaltyKP: 20,
    penaltyMult: 999,
    maxMult: 5.0,
    rules: [
      'Instant accountability reaction on every breached category.',
      'Multiplier resets to 1.0x and -20 KP on any overspend.',
      'Highest rewards (+70 KP) and maximum 5.0x multiplier potential.'
    ],
    lines: {
      good: 'Fine. At least you are trying. Do not make me regret trusting you with this budget.',
      warn: "I see what you are buying. The neighbor's kid saves half their income. Just saying.",
      over: "I didn't raise you to waste money like this! Multiplier reset to 1.0x. Review your balance!"
    },
    behaviorDetails: {
      overview:
        'Mother gives the highest rewards for consistency (+70 KP, 5.0x multiplier), with zero tolerance for blown budgets.',
      spendingRules: [
        'No grace period once a category hits 100%.',
        'Multiplier resets back to 1.0x immediately on overspend.',
        'Fastest KP earning rate when you stay disciplined.'
      ],
      rewardsExplanation: '+70 KP + 0.25x rapid multiplier build-up up to 5.0x max.',
      penaltiesExplanation: '-20 KP deduction and full multiplier reset to 1.0x.'
    }
  }
};
