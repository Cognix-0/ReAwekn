<script setup lang="ts">
import { ref, reactive, onMounted, onUnmounted } from 'vue'
import HeaderNav from './components/HeaderNav.vue'
import HeroSection from './components/HeroSection.vue'
import RegistrationForm from './components/RegistrationForm.vue'
import ModulesSection from './components/ModulesSection.vue'
import DashboardPreview from './components/DashboardPreview.vue'
import StatusPage from './components/StatusPage.vue'
import QuestsPage from './components/QuestsPage.vue'
import SkillsPage from './components/SkillsPage.vue'
import GatesPage from './components/GatesPage.vue'
import SystemPage from './components/SystemPage.vue'
import ShopPage from './components/ShopPage.vue'
import FooterSection from './components/FooterSection.vue'
import { useAuth } from './composables/useAuth'
import type { NavLink, ModuleCard, PlayerStats, ActivityDay, RegistrationPayload } from './types'

const navLinks: NavLink[] = [
  { id: 'status', label: 'Status', href: '#status' },
  { id: 'quests', label: 'Quests', href: '#quests' },
  { id: 'gates', label: 'Gates', href: '#gates' },
  { id: 'skills', label: 'Skills', href: '#skills' },
  { id: 'system', label: 'System', href: '#system' },
  { id: 'shop', label: 'Shop', href: '#shop' },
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
const currentView = ref<'status' | 'quests' | 'skills' | 'gates' | 'system' | 'shop' | 'landing'>('status')
const isAuthModalOpen = ref(false)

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

const { login: performAuthLogin, checkLocalToken } = useAuth()

async function handleRegistration(payload: RegistrationPayload & { mode?: 'login' | 'register' }) {
  console.log('Player Authentication/Registration:', payload.email, payload.mode)
  
  if (payload.mode === 'login') {
    try {
      const username = payload.email.includes('@') ? payload.email.split('@')[0] : payload.email
      await performAuthLogin(username, payload.password)
    } catch (e) {
      console.warn('DummyJSON authentication failed, proceeding with normal simulation.', e)
    }
  }

  isAuthModalOpen.value = false
  handleGainXp(500)
}

function handleNavigate(sectionId: string) {
  if (sectionId === 'register') {
    isAuthModalOpen.value = true
    return
  }

  if (sectionId === 'status') {
    currentView.value = 'status'
    activeSection.value = 'status'
    window.scrollTo({ top: 0, behavior: 'smooth' })
    return
  }

  if (sectionId === 'quests') {
    currentView.value = 'quests'
    activeSection.value = 'quests'
    window.scrollTo({ top: 0, behavior: 'smooth' })
    return
  }

  if (sectionId === 'skills') {
    currentView.value = 'skills'
    activeSection.value = 'skills'
    window.scrollTo({ top: 0, behavior: 'smooth' })
    return
  }

  if (sectionId === 'gates') {
    currentView.value = 'gates'
    activeSection.value = 'gates'
    window.scrollTo({ top: 0, behavior: 'smooth' })
    return
  }

  if (sectionId === 'system') {
    currentView.value = 'system'
    activeSection.value = 'system'
    window.scrollTo({ top: 0, behavior: 'smooth' })
    return
  }

  if (sectionId === 'shop') {
    currentView.value = 'shop'
    activeSection.value = 'shop'
    window.scrollTo({ top: 0, behavior: 'smooth' })
    return
  }

  if (sectionId === 'home') {
    currentView.value = 'landing'
    activeSection.value = 'home'
    window.scrollTo({ top: 0, behavior: 'smooth' })
    return
  }

  currentView.value = 'landing'
  activeSection.value = sectionId
  setTimeout(() => {
    const element = document.getElementById(sectionId)
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' })
    }
  }, 100)
}

function handleKeydown(e: KeyboardEvent) {
  if (e.key === 'Escape' && isAuthModalOpen.value) {
    isAuthModalOpen.value = false
  }
}

function updateActiveSectionOnScroll() {
  if (
    currentView.value === 'status' ||
    currentView.value === 'quests' ||
    currentView.value === 'skills' ||
    currentView.value === 'gates' ||
    currentView.value === 'system' ||
    currentView.value === 'shop'
  )
    return

  const sections = ['home', 'status', 'quests', 'gates', 'skills', 'system', 'shop', 'register']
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
  checkLocalToken()
  window.addEventListener('scroll', updateActiveSectionOnScroll, { passive: true })
  window.addEventListener('keydown', handleKeydown)
})

onUnmounted(() => {
  window.removeEventListener('scroll', updateActiveSectionOnScroll)
  window.removeEventListener('keydown', handleKeydown)
})
</script>

<template>
  <HeaderNav
    :links="navLinks"
    :active-section="activeSection"
    @navigate="handleNavigate"
  />

  <template v-if="currentView === 'status'">
    <StatusPage />
  </template>

  <template v-else-if="currentView === 'quests'">
    <QuestsPage />
  </template>

  <template v-else-if="currentView === 'skills'">
    <SkillsPage />
  </template>

  <template v-else-if="currentView === 'gates'">
    <GatesPage />
  </template>

  <template v-else-if="currentView === 'system'">
    <SystemPage />
  </template>

  <template v-else-if="currentView === 'shop'">
    <ShopPage />
  </template>

  <main v-else>
    <HeroSection @navigate="handleNavigate">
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

    <section class="final-cta section-shell min-h-[460px] grid place-items-center text-center overflow-hidden relative">
      <div class="ring-field absolute w-[min(80vw,820px)] aspect-square border border-cyan/10 rounded-full before:content-[''] before:absolute before:inset-[14%] before:border before:border-violet/10 before:rounded-full" aria-hidden="true"></div>
      <div class="relative z-10">
        <p class="section-kicker mb-4 text-violet font-bold text-xs tracking-[2.4px] uppercase">Begin Your Ascension</p>
        <h2 class="mb-4 text-text text-4xl md:text-5xl font-black tracking-[3.36px]">Ready To Awaken?</h2>
        <p class="max-w-[700px] mx-auto mb-9 text-muted text-lg md:text-xl leading-relaxed">Join thousands of players who have turned their habits into power. Your system is waiting to be activated.</p>
        <a class="primary-button" href="#register" @click.prevent="handleNavigate('register')">
          Start Your Journey <span aria-hidden="true">></span>
        </a>
      </div>
    </section>
  </main>

  <FooterSection :links="navLinks" @navigate="handleNavigate" />

  <!-- System Authorization Modal Overlay -->
  <Transition name="auth-modal">
    <div
      v-if="isAuthModalOpen"
      class="auth-modal-overlay"
      @click.self="isAuthModalOpen = false"
    >
      <div class="auth-modal-wrapper">
        <RegistrationForm
          :show-close="true"
          @submit="handleRegistration"
          @close="isAuthModalOpen = false"
        />
      </div>
    </div>
  </Transition>
</template>
