<script setup lang="ts">
import { ref, reactive, onMounted, onUnmounted } from 'vue'
import HeaderNav from './components/HeaderNav.vue'
import HeroSection from './components/HeroSection.vue'
import RegistrationForm from './components/RegistrationForm.vue'
import ModulesSection from './components/ModulesSection.vue'
import DashboardPreview from './components/DashboardPreview.vue'
import FooterSection from './components/FooterSection.vue'
import type { NavLink, ModuleCard, PlayerStats, ActivityDay, RegistrationPayload } from './types'

const navLinks: NavLink[] = [
  { id: 'status', label: 'Status', href: '#status' },
  { id: 'quests', label: 'Quests', href: '#quests' },
  { id: 'gates', label: 'Gates', href: '#gates' },
  { id: 'skills', label: 'Skills', href: '#skills' },
  { id: 'system', label: 'System', href: '#system' },
  { id: 'register', label: 'Enter System', href: '#register', isCta: true }
]

const modules: ModuleCard[] = [
  {
    id: 'status-module',
    icon: 'ST',
    title: 'Status',
    description: 'Track Vitality, Mind, Productivity, and Social with live progress metrics.'
  },
  {
    id: 'quests',
    icon: 'QT',
    title: 'Quests',
    description: 'Complete daily missions and weekly goals to earn XP and unlock new tiers.'
  },
  {
    id: 'gates',
    icon: 'GT',
    title: 'Gates',
    description: 'Accept powerful challenges that push your limits and reward rare upgrades.'
  },
  {
    id: 'skills',
    icon: 'SK',
    title: 'Skills',
    description: 'Build permanent real-world abilities that level up, rank, and evolve.'
  }
]

const chartData: ActivityDay[] = [
  { day: 'Mon', value: 42 },
  { day: 'Tue', value: 58 },
  { day: 'Wed', value: 50 },
  { day: 'Thu', value: 94 },
  { day: 'Fri', value: 64 },
  { day: 'Sat', value: 72 },
  { day: 'Sun', value: 100 }
]

const playerStats = reactive<PlayerStats>({
  level: 24,
  currentXp: 680,
  nextLevelXp: 1000,
  totalXp: 4820,
  questsCompleted: 18,
  totalQuests: 21,
  rank: 'Silver',
  xpToNextRank: 680,
  nextRank: 'Gold',
  activeGates: 3,
  dailyStreak: 12,
  topSkill: 'Discipline'
})

const activeSection = ref('status')

function handleGainXp(amount: number) {
  playerStats.currentXp += amount
  playerStats.totalXp += amount
  if (playerStats.xpToNextRank > amount) {
    playerStats.xpToNextRank -= amount
  } else {
    playerStats.xpToNextRank = 0
    playerStats.rank = 'Gold'
    playerStats.nextRank = 'Platinum'
  }

  while (playerStats.currentXp >= playerStats.nextLevelXp) {
    playerStats.currentXp -= playerStats.nextLevelXp
    playerStats.level += 1
  }
}

function handleCompleteQuest() {
  if (playerStats.questsCompleted < playerStats.totalQuests) {
    playerStats.questsCompleted += 1
    handleGainXp(150)
  }
}

function handleRegistration(payload: RegistrationPayload) {
  console.log('Player Registered:', payload.email)
  handleGainXp(500)
}

function scrollToSection(sectionId: string) {
  activeSection.value = sectionId
  const element = document.getElementById(sectionId)
  if (element) {
    element.scrollIntoView({ behavior: 'smooth' })
  }
}

function updateActiveSectionOnScroll() {
  const sections = ['home', 'status', 'quests', 'gates', 'skills', 'system', 'register']
  const scrollPosition = window.scrollY + 200

  for (const sectionId of sections) {
    const el = document.getElementById(sectionId)
    if (el) {
      const top = el.offsetTop
      const height = el.offsetHeight
      if (scrollPosition >= top && scrollPosition < top + height) {
        activeSection.value = sectionId
        break
      }
    }
  }
}

onMounted(() => {
  window.addEventListener('scroll', updateActiveSectionOnScroll, { passive: true })
})

onUnmounted(() => {
  window.removeEventListener('scroll', updateActiveSectionOnScroll)
})
</script>

<template>
  <HeaderNav
    :links="navLinks"
    :active-section="activeSection"
    @navigate="scrollToSection"
  />

  <main>
    <HeroSection @navigate="scrollToSection">
      <template #form>
        <RegistrationForm @submit="handleRegistration" />
      </template>
    </HeroSection>

    <ModulesSection :modules="modules" />

    <DashboardPreview
      :stats="playerStats"
      :chart-data="chartData"
      @gain-xp="handleGainXp"
      @complete-quest="handleCompleteQuest"
    />

    <section class="final-cta section-shell">
      <div class="ring-field" aria-hidden="true"></div>
      <p class="section-kicker">Begin Your Ascension</p>
      <h2>Ready To Awaken?</h2>
      <p>Join thousands of players who have turned their habits into power. Your system is waiting to be activated.</p>
      <a class="primary-button" href="#register" @click.prevent="scrollToSection('register')">
        Start Your Journey <span aria-hidden="true">></span>
      </a>
    </section>
  </main>

  <FooterSection :links="navLinks" @navigate="scrollToSection" />
</template>
