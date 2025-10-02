// Mock data for the EnerGuide Smart Energy Assistant

export const electricityPrices = [
  0.12, 0.11, 0.10, 0.09, 0.08, 0.07, 0.08, 0.10, // 0-7
  0.15, 0.18, 0.22, 0.25, 0.28, 0.30, 0.32, 0.29, // 8-15
  0.26, 0.23, 0.20, 0.17, 0.15, 0.14, 0.13, 0.12, // 16-23
];

export const priceLabels = [
  '0', '3', '6', '9', '12', '15', '18', '21'
];

export const carChargeLevel = 75; // percentage

// Enhanced appliance data for EnerGuide
export interface Appliance {
  id: number;
  name: string;
  icon: string;
  powerUsage: number; // watts
  duration: number; // minutes
  isSmart: boolean;
  isActive: boolean;
  scheduledTime: string;
  timeWindow: {
    start: string; // HH:MM format
    end: string;   // HH:MM format
  };
  optimalTime: string;
  status: 'green' | 'orange' | 'red';
  autoStart: boolean;
  lastUsed: string;
  energySaved: number; // kWh saved this month
}

export const appliances: Appliance[] = [
  {
    id: 1,
    name: 'Washing Machine',
    icon: '🧺',
    powerUsage: 1500,
    duration: 120,
    isSmart: true,
    isActive: false,
    scheduledTime: '14:00',
    timeWindow: { start: '12:00', end: '18:00' },
    optimalTime: '02:30',
    status: 'green',
    autoStart: true,
    lastUsed: '2025-10-01T14:00:00Z',
    energySaved: 12.5
  },
  {
    id: 2,
    name: 'Dishwasher',
    icon: '🍽️',
    powerUsage: 1800,
    duration: 90,
    isSmart: true,
    isActive: true,
    scheduledTime: '02:00',
    timeWindow: { start: '20:00', end: '06:00' },
    optimalTime: '02:15',
    status: 'green',
    autoStart: false,
    lastUsed: '2025-10-01T20:30:00Z',
    energySaved: 8.3
  },
  {
    id: 3,
    name: 'EV Charger',
    icon: '🚗',
    powerUsage: 7200,
    duration: 180,
    isSmart: true,
    isActive: true,
    scheduledTime: '03:00',
    timeWindow: { start: '22:00', end: '06:00' },
    optimalTime: '02:45',
    status: 'green',
    autoStart: true,
    lastUsed: '2025-10-01T03:00:00Z',
    energySaved: 15.7
  },
  {
    id: 4,
    name: 'Shower',
    icon: '🚿',
    powerUsage: 3000,
    duration: 15,
    isSmart: false,
    isActive: false,
    scheduledTime: '07:30',
    timeWindow: { start: '07:00', end: '09:00' },
    optimalTime: '07:45',
    status: 'orange',
    autoStart: false,
    lastUsed: '2025-10-01T07:30:00Z',
    energySaved: 3.2
  },
  {
    id: 5,
    name: 'Oven',
    icon: '🍳',
    powerUsage: 2400,
    duration: 45,
    isSmart: true,
    isActive: false,
    scheduledTime: '18:00',
    timeWindow: { start: '17:00', end: '20:00' },
    optimalTime: '18:30',
    status: 'red',
    autoStart: false,
    lastUsed: '2025-09-30T18:00:00Z',
    energySaved: 5.8
  }
];

export const neighborhoodSpots = {
  total: 20,
  available: 8,
  occupied: 12,
};

export const neighbors = [
  { id: 1, name: 'John Doe', sharing: true, availablePower: 5.2 },
  { id: 2, name: 'Jane Smith', sharing: false, availablePower: 0 },
  { id: 3, name: 'Bob Johnson', sharing: true, availablePower: 3.8 },
];

// Wearable activity data
export interface UserActivity {
  id: string;
  activity: 'showering' | 'cooking' | 'exercising' | 'away' | 'sleeping' | 'working';
  startTime: string;
  endTime: string;
  confidence: number; // 0-1
}

export const currentUserActivity: UserActivity = {
  id: 'current',
  activity: 'working',
  startTime: '2025-10-01T09:00:00Z',
  endTime: '2025-10-01T17:00:00Z',
  confidence: 0.95
};

export const predictedActivities: UserActivity[] = [
  {
    id: 'pred1',
    activity: 'cooking',
    startTime: '2025-10-01T18:00:00Z',
    endTime: '2025-10-01T19:00:00Z',
    confidence: 0.85
  },
  {
    id: 'pred2',
    activity: 'showering',
    startTime: '2025-10-01T07:30:00Z',
    endTime: '2025-10-01T07:45:00Z',
    confidence: 0.78
  }
];

// Energy savings history
export interface EnergySavings {
  date: string;
  kwhSaved: number;
  costSaved: number;
  appliancesUsed: number;
}

export const energySavingsHistory: EnergySavings[] = [
  { date: '2025-10-01', kwhSaved: 8.5, costSaved: 1.23, appliancesUsed: 3 },
  { date: '2025-09-30', kwhSaved: 7.2, costSaved: 1.05, appliancesUsed: 4 },
  { date: '2025-09-29', kwhSaved: 9.1, costSaved: 1.32, appliancesUsed: 2 },
  { date: '2025-09-28', kwhSaved: 6.8, costSaved: 0.99, appliancesUsed: 3 },
  { date: '2025-09-27', kwhSaved: 8.9, costSaved: 1.29, appliancesUsed: 5 },
  { date: '2025-09-26', kwhSaved: 7.5, costSaved: 1.09, appliancesUsed: 3 },
  { date: '2025-09-25', kwhSaved: 9.3, costSaved: 1.35, appliancesUsed: 4 },
];

// Gamification data
export interface UserProfile {
  id: string;
  name: string;
  avatar: string;
  totalEnergySaved: number; // kWh
  totalCostSaved: number; // €
  streakDays: number;
  badges: Badge[];
  rank: number;
  points: number;
}

export interface Badge {
  id: string;
  name: string;
  description: string;
  icon: string;
  earnedDate: string;
  rarity: 'common' | 'rare' | 'epic' | 'legendary';
}

export const currentUser: UserProfile = {
  id: 'user1',
  name: 'Alex Johnson',
  avatar: '👤',
  totalEnergySaved: 245.8,
  totalCostSaved: 35.67,
  streakDays: 12,
  rank: 3,
  points: 2840,
  badges: [
    {
      id: 'early_bird',
      name: 'Early Bird',
      description: 'Used appliances during optimal hours 50 times',
      icon: '🐦',
      earnedDate: '2025-09-15',
      rarity: 'common'
    },
    {
      id: 'energy_saver',
      name: 'Energy Saver',
      description: 'Saved 100 kWh of energy',
      icon: '⚡',
      earnedDate: '2025-09-20',
      rarity: 'rare'
    },
    {
      id: 'smart_scheduler',
      name: 'Smart Scheduler',
      description: 'Scheduled 25 appliances automatically',
      icon: '🧠',
      earnedDate: '2025-09-25',
      rarity: 'epic'
    }
  ]
};

export interface LeaderboardEntry {
  user: UserProfile;
  energySaved: number;
  rank: number;
  trend: 'up' | 'down' | 'same';
}

export const leaderboard: LeaderboardEntry[] = [
  {
    user: {
      id: 'user2',
      name: 'Sarah Chen',
      avatar: '👩',
      totalEnergySaved: 312.5,
      totalCostSaved: 45.31,
      streakDays: 8,
      rank: 1,
      points: 3250,
      badges: []
    },
    energySaved: 312.5,
    rank: 1,
    trend: 'same'
  },
  {
    user: {
      id: 'user3',
      name: 'Mike Rodriguez',
      avatar: '👨',
      totalEnergySaved: 289.3,
      totalCostSaved: 41.95,
      streakDays: 15,
      rank: 2,
      points: 2980,
      badges: []
    },
    energySaved: 289.3,
    rank: 2,
    trend: 'up'
  },
  {
    user: currentUser,
    energySaved: 245.8,
    rank: 3,
    trend: 'down'
  }
];

// Smart scheduling preferences
export interface SchedulingPreferences {
  autoStartEnabled: boolean;
  notificationEnabled: boolean;
  maxDelayMinutes: number;
  preferredTimeWindows: {
    morning: { start: string; end: string };
    afternoon: { start: string; end: string };
    evening: { start: string; end: string };
    night: { start: string; end: string };
  };
  appliancePriorities: { [applianceId: number]: 'high' | 'medium' | 'low' };
}

export const userPreferences: SchedulingPreferences = {
  autoStartEnabled: true,
  notificationEnabled: true,
  maxDelayMinutes: 60,
  preferredTimeWindows: {
    morning: { start: '06:00', end: '12:00' },
    afternoon: { start: '12:00', end: '18:00' },
    evening: { start: '18:00', end: '22:00' },
    night: { start: '22:00', end: '06:00' }
  },
  appliancePriorities: {
    1: 'medium', // Washing Machine
    2: 'high',   // Dishwasher
    3: 'high',   // EV Charger
    4: 'low',    // Shower
    5: 'medium'  // Oven
  }
};