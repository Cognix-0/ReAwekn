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
