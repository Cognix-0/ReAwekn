export interface NavLink {
  id: string
  label: string
  href: string
  isCta?: boolean
}

export interface ModuleCard {
  id: string
  icon: string
  title: string
  description: string
}

export interface PlayerStats {
  level: number
  currentXp: number
  nextLevelXp: number
  totalXp: number
  questsCompleted: number
  totalQuests: number
  rank: 'Bronze' | 'Silver' | 'Gold' | 'Platinum' | 'Diamond'
  xpToNextRank: number
  nextRank: string
  activeGates: number
  dailyStreak: number
  topSkill: string
}

export interface ActivityDay {
  day: string
  value: number // 0 - 100 percentage
}

export interface RegistrationPayload {
  email: string
  password: string
  confirmPassword: string
}

export interface FormValidationResult {
  valid: boolean
  errors: {
    email?: string
    password?: string
    confirmPassword?: string
  }
}

export interface StatusMetric {
  id: string
  label: string
  value: number
  change: string
  color: 'cyan' | 'violet' | 'mint' | 'orange'
}

export interface WeeklyChartData {
  day: string
  xp: number
  quests: number
}

export interface NotificationItem {
  id: string
  prefix?: string
  highlight?: string
  suffix?: string
  timeAgo: string
  color: 'cyan' | 'violet' | 'mint' | 'orange'
}

export interface QuestItem {
  id: string
  title: string
  xp: number
  difficulty: 'Easy' | 'Medium' | 'Hard'
  category: string
  completed: boolean
}

export interface CompletedQuestItem {
  id: string
  title: string
  xp: number
  timeAgo: string
}

export interface SkillItem {
  id: string
  name: string
  icon: string
  subtitle: string
  description: string
  level: number
  currentXp: number
  maxXp: number
  color: 'cyan' | 'violet' | 'mint' | 'orange' | 'blue' | 'pink'
}

export interface GateItem {
  id: string
  rank: string
  icon: string
  title: string
  description: string
  rewardXp: string
  locked: boolean
}




