import {
  Transaction,
  CategoryBudget,
  FinancialGoal,
  ShopItem,
  Achievement,
  LeaderboardUser
} from '../types';

export const INITIAL_TRANSACTIONS: Transaction[] = [
  {
    id: 't1',
    type: 'expense',
    cat: 'Food',
    name: 'Brown Sugar Boba Tea',
    amount: 220,
    account: 'Main Wallet',
    date: 'Today',
    time: '02:15 PM'
  },
  {
    id: 't2',
    type: 'expense',
    cat: 'Transport',
    name: 'Metro Day Pass',
    amount: 140,
    account: 'Debit Card',
    date: 'Today',
    time: '09:30 AM'
  },
  {
    id: 't3',
    type: 'income',
    cat: 'Income',
    name: 'Monthly Allowance',
    amount: 5900,
    account: 'Main Wallet',
    date: 'Yesterday',
    time: '11:00 AM'
  },
  {
    id: 't4',
    type: 'expense',
    cat: 'Wants',
    name: 'Mechanical Keycap Set',
    amount: 890,
    account: 'Main Wallet',
    date: '2 days ago',
    time: '07:45 PM'
  },
  {
    id: 't5',
    type: 'expense',
    cat: 'Health',
    name: 'Vitamin & Protein Pack',
    amount: 450,
    account: 'Cash',
    date: '3 days ago',
    time: '05:20 PM'
  }
];

export const INITIAL_BUDGETS: CategoryBudget[] = [
  { id: 'b1', cat: 'Food', limit: 2000, spent: 1180, icon: '🧋' },
  { id: 'b2', cat: 'Wants', limit: 1500, spent: 1290, icon: '🎮' },
  { id: 'b3', cat: 'Transport', limit: 1200, spent: 440, icon: '🚇' },
  { id: 'b4', cat: 'Health', limit: 1200, spent: 450, icon: '💊' }
];

export const INITIAL_GOALS: FinancialGoal[] = [
  {
    id: 'g1',
    title: 'Emergency Laptop Fund',
    description: 'Build a reliable savings buffer for college & work tech upgrades.',
    targetAmount: 15000,
    savedAmount: 10200,
    startDate: '2025-01-10',
    endDate: '2025-06-30'
  },
  {
    id: 'g2',
    title: 'Weekend Kyoto Trip',
    description: 'Flight, capsule hotel, and ramen budget.',
    targetAmount: 35000,
    savedAmount: 14500,
    startDate: '2025-02-01',
    endDate: '2025-12-15'
  }
];

export const INITIAL_SHOP_ITEMS: ShopItem[] = [
  {
    id: 's1',
    name: 'Neon Obsidian Frame',
    cost: 450,
    unlocked: true,
    type: 'frame',
    icon: '👑',
    gradient: 'from-[#7B2EFF] to-[#4C1D95]'
  },
  {
    id: 's2',
    name: 'Sakura Aura Theme',
    cost: 800,
    unlocked: false,
    type: 'theme',
    icon: '🌸',
    gradient: 'from-pink-600 to-purple-800'
  },
  {
    id: 's3',
    name: 'Golden Multiplier FX',
    cost: 1200,
    unlocked: false,
    type: 'animation',
    icon: '⚡',
    gradient: 'from-amber-500 to-orange-700'
  },
  {
    id: 's4',
    name: 'Cyber Samurai Skin',
    cost: 1500,
    unlocked: false,
    type: 'skin',
    icon: '🗡️',
    gradient: 'from-indigo-500 to-fuchsia-700'
  }
];

export const INITIAL_ACHIEVEMENTS: Achievement[] = [
  {
    id: 'a1',
    icon: '🔥',
    name: '7-Day Discipline Streak',
    desc: 'Logged expenses cleanly for 7 consecutive days.',
    earned: true,
    earnedDate: 'Today'
  },
  {
    id: 'a2',
    icon: '🧋',
    name: 'Boba Breaker',
    desc: 'Skipped impulse drinks 3 times in a single week.',
    earned: true,
    earnedDate: '2 days ago'
  },
  {
    id: 'a3',
    icon: '🛡️',
    name: 'Mother Survivor',
    desc: 'Survive 30 days on Extreme Mode without a reset.',
    earned: false
  },
  {
    id: 'a4',
    icon: '💎',
    name: '5.0x Legend',
    desc: 'Reach the maximum 5.0x Pocketmoney coins multiplier.',
    earned: false
  }
];

export const MOCK_LEADERBOARD: LeaderboardUser[] = [
  {
    rank: 1,
    name: 'Kenji_Saves',
    score: 4820,
    streak: 24,
    savedPct: 68,
    badge: 'Mother Survivor',
    avatar: '🦁',
    isCurrentUser: false,
    rankChange: 1
  },
  {
    rank: 2,
    name: 'MeiLing_HQ',
    score: 3910,
    streak: 19,
    savedPct: 59,
    badge: 'Vault Master',
    avatar: '🦊',
    isCurrentUser: false,
    rankChange: 0
  },
  {
    rank: 3,
    name: 'ArjunBudget',
    score: 3120,
    streak: 14,
    savedPct: 51,
    badge: 'Boba Breaker',
    avatar: '🐼',
    isCurrentUser: false,
    rankChange: 2
  },
  {
    rank: 4,
    name: 'AIsianFinance_You',
    score: 2450,
    streak: 7,
    savedPct: 44,
    badge: 'Rising Boss',
    avatar: '👑',
    isCurrentUser: true,
    rankChange: 3
  },
  {
    rank: 5,
    name: 'Chloe_Wallet',
    score: 2100,
    streak: 5,
    savedPct: 38,
    badge: 'Steady Saver',
    avatar: '🐱',
    isCurrentUser: false,
    rankChange: 0
  }
];
