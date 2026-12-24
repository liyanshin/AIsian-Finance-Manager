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
    initialPM: 100,
    dailyStreakPM: 5,
    weeklyStreakPM: 15,
    rewardKP: 5,
    rewardMult: 0.1,
    penaltyPM: 0,
    penaltyKP: 0,
    penaltyMult: 0,
    maxMult: 2.0,
    rules: [
      'Starts with 100 Pocketmoney coins (PMs) saved in your account.',
      'No PM deduction when overspending (-0 PM) — pure encouragement mode.',
      'Earn +5 PM per daily streak and +15 PM per weekly streak.'
    ],
    lines: {
      good: 'Small savings add up — proud of you! Keep the streak alive.',
      warn: 'Hey, you are getting close to your category limit. Take it easy on the next buy.',
      over: 'It is okay! We overspent a little and deducted 0 PM. Tomorrow is a fresh start — stay mindful.',
      negative: 'Yo, your Pocketmoney coins are below zero! Chill on the spending and let us get back on track.'
    },
    behaviorDetails: {
      overview:
        'Brother is your relaxed financial buddy. He starts you with 100 PMs, celebrates every no-overspend streak, and never deducts PMs when you slip up.',
      spendingRules: [
        'Starts with 100 Pocketmoney coins (PMs).',
        'Warning triggered at 75% category budget limit.',
        'Zero PM deductions for overspending (-0 PM).'
      ],
      rewardsExplanation:
        'Keep up your no-overspending streak to earn +5 PM per daily streak and +15 PM per weekly streak.',
      penaltiesExplanation:
        '0 PM deducted on overspend. If your PM balance ever falls to 0 or below, Brother will nudge you to control your spending.'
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
    initialPM: 75,
    dailyStreakPM: 7,
    weeklyStreakPM: 12,
    rewardKP: 7,
    rewardMult: 0.1,
    penaltyPM: 5,
    penaltyKP: 5,
    penaltyMult: 0.1,
    maxMult: 3.0,
    rules: [
      'Starts with 75 Pocketmoney coins (PMs) saved in your account.',
      'Deducts -5 PM every time you overspend a category.',
      'Earn +7 PM per daily streak and +12 PM per weekly streak.'
    ],
    lines: {
      good: 'Okay, not bad. Look at you actually saving your PMs for once.',
      warn: 'Boba again? Bold choice. That is your warning for today — do not test me.',
      over: 'Seriously? I warned you. -5 PMs gone! Step away from the checkout button.',
      negative: 'OMG, your Pocketmoney coins are NEGATIVE now! Put the card down and seriously control your spending!'
    },
    behaviorDetails: {
      overview:
        'Sister gives tough love. She starts you with 75 PMs and uses witty teasing plus -5 PM penalties to stop impulse buys before they wreck your wallet.',
      spendingRules: [
        'Starts with 75 Pocketmoney coins (PMs).',
        'Warning pops up at 75% category limit.',
        'Flagged red at 100% spend with -5 PM deduction.'
      ],
      rewardsExplanation:
        'Keep up your no-overspending streak to earn +7 PM per daily streak and +12 PM per weekly streak.',
      penaltiesExplanation:
        '-5 PM deducted on overspend. If PM hits 0 it goes negative, and Sister will nag you nonstop to control your spending.'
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
    initialPM: 50,
    dailyStreakPM: 10,
    weeklyStreakPM: 20,
    rewardKP: 10,
    rewardMult: 0.2,
    penaltyPM: 10,
    penaltyKP: 10,
    penaltyMult: 0.1,
    maxMult: 4.0,
    rules: [
      'Starts with 50 Pocketmoney coins (PMs) saved in your account.',
      'Deducts -10 PM on every overspend.',
      'Earn +10 PM per daily streak and +20 PM per weekly streak.'
    ],
    lines: {
      good: 'Transaction recorded. Discipline beats impulse. Stay focused on your goal.',
      warn: 'Warning: you are approaching your category limit. Protect your Pocketmoney coins.',
      over: 'Category budget breached. Unnecessary spending costs you -10 PMs. Stay disciplined.',
      negative: 'Your Pocketmoney coins are in the negative! This is unacceptable — immediately control your spending and review your budget!'
    },
    behaviorDetails: {
      overview:
        'Father demands focus and structure. He starts you with 50 PMs, treats budget limits like firm commitments, and rewards consistent discipline generously.',
      spendingRules: [
        'Starts with 50 Pocketmoney coins (PMs).',
        'Strict warning at 75% category capacity.',
        'Immediate -10 PM penalty on 100% threshold.'
      ],
      rewardsExplanation:
        'Keep up your no-overspending streak to earn +10 PM per daily streak and +20 PM per weekly streak.',
      penaltiesExplanation:
        '-10 PM deducted per overspend. PM goes negative below 0, and Father will firmly nag you to control your spending.'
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
    initialPM: 25,
    dailyStreakPM: 15,
    weeklyStreakPM: 30,
    rewardKP: 15,
    rewardMult: 0.25,
    penaltyPM: 15,
    penaltyKP: 15,
    penaltyMult: 999,
    maxMult: 5.0,
    rules: [
      'Starts with 25 Pocketmoney coins (PMs) saved in your account.',
      'Deducts -15 PM on any overspend.',
      'Earn +15 PM per daily streak and +30 PM per weekly streak.'
    ],
    lines: {
      good: 'Fine. At least you are trying. Do not make me regret trusting you with these PMs.',
      warn: "I see what you are buying. The neighbor's kid saves half their income. Just saying.",
      over: "I didn't raise you to waste money like this! -15 PMs deducted. Review your balance right now!",
      negative: "Are you seeing this?! Your Pocketmoney coins are NEGATIVE! Stop spending immediately and start acting responsible!"
    },
    behaviorDetails: {
      overview:
        'Mother gives the highest streak rewards (+15 PM daily, +30 PM weekly) starting from just 25 PMs, with strict -15 PM deductions for blown budgets.',
      spendingRules: [
        'Starts with 25 Pocketmoney coins (PMs).',
        'No grace period once a category hits 100%.',
        '-15 PM deducted immediately on overspend.'
      ],
      rewardsExplanation:
        'Keep up your no-overspending streak to earn +15 PM per daily streak and +30 PM per weekly streak.',
      penaltiesExplanation:
        '-15 PM deducted per overspend. PM drops below 0 into negative balance, and Mother will relentlessly nag you to control your spending.'
    }
  }
};
