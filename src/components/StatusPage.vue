<script setup lang="ts">
import { ref } from 'vue'
import { useStats } from '../composables/useStats'
import type { WeeklyChartData, NotificationItem } from '../types'

const activeTab = ref('status')
const { vitality, mind, productivity, social } = useStats()

const weeklyChartData = ref<WeeklyChartData[]>([
  { day: 'MON', xp: 45, quests: 35 },
  { day: 'TUE', xp: 55, quests: 45 },
  { day: 'WED', xp: 50, quests: 40 },
  { day: 'THU', xp: 95, quests: 70 },
  { day: 'FRI', xp: 60, quests: 50 },
  { day: 'SAT', xp: 75, quests: 60 },
  { day: 'SUN', xp: 100, quests: 85 }
])

const notifications = ref<NotificationItem[]>([
  {
    id: 'n1',
    prefix: 'New Gate unlocked: ',
    highlight: 'Iron Discipline',
    suffix: ' — B-Rank',
    timeAgo: '2 minutes ago',
    color: 'cyan'
  },
  {
    id: 'n2',
    prefix: 'Skill ',
    highlight: 'Communication',
    suffix: ' leveled up to Lv.8',
    timeAgo: '1 hour ago',
    color: 'violet'
  },
  {
    id: 'n3',
    prefix: 'Weekly quest streak reward: ',
    highlight: '+500 XP Bonus',
    suffix: '',
    timeAgo: '3 hours ago',
    color: 'mint'
  },
  {
    id: 'n4',
    prefix: 'Daily mission ',
    highlight: 'Meditate 15 min',
    suffix: ' expires in 2h',
    timeAgo: '6 hours ago',
    color: 'orange'
  }
])

function selectTab(tabId: string) {
  activeTab.value = tabId
}
</script>

<template>
  <div class="min-h-screen bg-bg text-text font-rajdhani flex flex-col py-6 px-4 md:px-8">
    <!-- Main Dashboard Shell -->
    <div class="flex-1 flex flex-col md:flex-row max-w-[1400px] w-full mx-auto gap-6">
      
      <!-- LEFT SIDEBAR -->
      <aside class="w-full md:w-[270px] shrink-0 flex flex-col gap-6">
        
        <!-- Player Card -->
        <div class="relative p-5 rounded-2xl border border-cyan/30 bg-[#060a1a]/85 backdrop-blur-xl shadow-[0_0_30px_rgba(0,229,255,0.12)]">
          <!-- HUD Corner Brackets -->
          <div class="hud-bracket tl"></div>
          <div class="hud-bracket tr"></div>
          <div class="hud-bracket bl"></div>
          <div class="hud-bracket br"></div>

          <div class="flex items-start justify-between mb-4">
            <div class="w-14 h-14 rounded-2xl bg-gradient-to-br from-cyan/20 to-violet/30 border border-cyan/40 flex items-center justify-center text-cyan text-2xl shadow-[0_0_15px_rgba(0,229,255,0.3)]">
              ⚔️
            </div>
            <div class="text-right">
              <span class="font-orbitron font-black text-cyan text-2xl tracking-wider leading-none">24</span>
              <span class="block text-[10px] text-cyan/70 font-orbitron font-bold tracking-widest mt-0.5">LVL</span>
            </div>
          </div>

          <h3 class="font-orbitron font-black text-text text-base tracking-wider mb-0.5">SHADOW PLAYER</h3>
          <p class="text-violet font-semibold text-xs tracking-wider mb-4">● SILVER RANK — HUNTER</p>

          <div>
            <div class="flex justify-between items-center text-[11px] font-bold text-muted mb-1.5 uppercase tracking-wider">
              <span>XP Progress</span>
              <span class="text-text">4820 / 5500</span>
            </div>
            <div class="h-2 rounded-full bg-white/10 overflow-hidden p-0.5 border border-cyan/20">
              <div class="h-full rounded-full bg-gradient-to-r from-cyan via-violet to-cyan shadow-[0_0_10px_#00e5ff]" style="width: 87.6%"></div>
            </div>
          </div>
        </div>

        <!-- CORE Menu Section -->
        <div class="flex flex-col gap-1.5">
          <span class="text-[10px] font-bold tracking-[2px] text-muted/50 uppercase px-3 mb-1">CORE</span>
          
          <button
            class="flex items-center justify-between px-4 py-3 rounded-xl transition-all duration-200 font-orbitron text-xs font-bold tracking-wider cursor-pointer"
            :class="activeTab === 'status' ? 'border border-cyan/50 bg-cyan/15 text-cyan shadow-[0_0_15px_rgba(0,229,255,0.2)]' : 'border border-transparent text-muted hover:text-text hover:bg-white/5'"
            @click="selectTab('status')"
          >
            <span class="flex items-center gap-2.5">
              <span class="text-cyan">⚡</span> Status
            </span>
          </button>

          <button
            class="flex items-center justify-between px-4 py-3 rounded-xl transition-all duration-200 font-orbitron text-xs font-bold tracking-wider cursor-pointer"
            :class="activeTab === 'quests' ? 'border border-cyan/50 bg-cyan/15 text-cyan shadow-[0_0_15px_rgba(0,229,255,0.2)]' : 'border border-transparent text-muted hover:text-text hover:bg-white/5'"
            @click="selectTab('quests')"
          >
            <span class="flex items-center gap-2.5">
              <span>📋</span> Quests
            </span>
            <span class="px-2 py-0.5 text-[11px] rounded-full bg-cyan/20 text-cyan border border-cyan/30">3</span>
          </button>

          <button
            class="flex items-center justify-between px-4 py-3 rounded-xl transition-all duration-200 font-orbitron text-xs font-bold tracking-wider cursor-pointer"
            :class="activeTab === 'gates' ? 'border border-cyan/50 bg-cyan/15 text-cyan shadow-[0_0_15px_rgba(0,229,255,0.2)]' : 'border border-transparent text-muted hover:text-text hover:bg-white/5'"
            @click="selectTab('gates')"
          >
            <span class="flex items-center gap-2.5">
              <span>🌀</span> Gates
            </span>
            <span class="px-2 py-0.5 text-[11px] rounded-full bg-cyan/20 text-cyan border border-cyan/30">2</span>
          </button>

          <button
            class="flex items-center justify-between px-4 py-3 rounded-xl transition-all duration-200 font-orbitron text-xs font-bold tracking-wider cursor-pointer"
            :class="activeTab === 'skills' ? 'border border-cyan/50 bg-cyan/15 text-cyan shadow-[0_0_15px_rgba(0,229,255,0.2)]' : 'border border-transparent text-muted hover:text-text hover:bg-white/5'"
            @click="selectTab('skills')"
          >
            <span class="flex items-center gap-2.5">
              <span>🧠</span> Skills
            </span>
          </button>
        </div>

        <!-- SYSTEM Menu Section -->
        <div class="flex flex-col gap-1.5 mt-2">
          <span class="text-[10px] font-bold tracking-[2px] text-muted/50 uppercase px-3 mb-1">SYSTEM</span>

          <button
            class="flex items-center justify-between px-4 py-3 rounded-xl transition-all duration-200 font-orbitron text-xs font-bold tracking-wider cursor-pointer"
            :class="activeTab === 'system' ? 'border border-cyan/50 bg-cyan/15 text-cyan shadow-[0_0_15px_rgba(0,229,255,0.2)]' : 'border border-transparent text-muted hover:text-text hover:bg-white/5'"
            @click="selectTab('system')"
          >
            <span class="flex items-center gap-2.5">
              <span>⚙️</span> System
            </span>
          </button>

          <button
            class="flex items-center justify-between px-4 py-3 rounded-xl transition-all duration-200 font-orbitron text-xs font-bold tracking-wider cursor-pointer"
            :class="activeTab === 'notifications' ? 'border border-cyan/50 bg-cyan/15 text-cyan shadow-[0_0_15px_rgba(0,229,255,0.2)]' : 'border border-transparent text-muted hover:text-text hover:bg-white/5'"
            @click="selectTab('notifications')"
          >
            <span class="flex items-center gap-2.5">
              <span>🔔</span> Notifications
            </span>
            <span class="px-2 py-0.5 text-[11px] rounded-full bg-cyan/20 text-cyan border border-cyan/30">5</span>
          </button>

          <button
            class="flex items-center justify-between px-4 py-3 rounded-xl transition-all duration-200 font-orbitron text-xs font-bold tracking-wider cursor-pointer"
            :class="activeTab === 'settings' ? 'border border-cyan/50 bg-cyan/15 text-cyan shadow-[0_0_15px_rgba(0,229,255,0.2)]' : 'border border-transparent text-muted hover:text-text hover:bg-white/5'"
            @click="selectTab('settings')"
          >
            <span class="flex items-center gap-2.5">
              <span>⚙️</span> Settings
            </span>
          </button>
        </div>

      </aside>

      <!-- MAIN WORKSPACE CONTENT -->
      <main class="flex-1 flex flex-col gap-6">

        <!-- Title & Session Header -->
        <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-2 border-b border-violet/20">
          <div>
            <h1 class="font-orbitron font-black text-2xl md:text-3xl text-text tracking-[2.5px] uppercase">
              STATUS OVERVIEW
            </h1>
            <p class="text-muted text-sm mt-0.5">Player dashboard — all systems nominal</p>
          </div>
          <div class="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full border border-cyan/30 bg-cyan/10 text-cyan text-xs font-semibold self-start sm:self-auto shadow-[0_0_12px_rgba(0,229,255,0.15)]">
            <span class="pulse-dot"></span>
            <span>Session Active · Day 12</span>
          </div>
        </div>

        <!-- 4 Metric Cards Row -->
        <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <!-- VITALITY -->
          <div class="p-5 rounded-2xl border border-cyan/30 bg-[#060a1a]/70 backdrop-blur-md shadow-[0_0_20px_rgba(0,229,255,0.08)]">
            <span class="block text-[11px] font-bold tracking-[1.8px] text-muted uppercase mb-3">VITALITY</span>
            <div class="font-orbitron font-black text-4xl text-cyan tracking-wider mb-3 drop-shadow-[0_0_12px_rgba(0,229,255,0.6)]">
              {{ vitality }}
            </div>
            <div class="h-1.5 rounded-full bg-white/10 overflow-hidden mb-3">
              <div class="h-full rounded-full bg-gradient-to-r from-cyan to-cyan/80 shadow-[0_0_8px_#00e5ff]" :style="{ width: vitality + '%' }"></div>
            </div>
            <span class="text-xs font-semibold text-cyan/90">↑ +4 this week</span>
          </div>

          <!-- MIND -->
          <div class="p-5 rounded-2xl border border-violet/30 bg-[#060a1a]/70 backdrop-blur-md shadow-[0_0_20px_rgba(124,77,255,0.08)]">
            <span class="block text-[11px] font-bold tracking-[1.8px] text-muted uppercase mb-3">MIND</span>
            <div class="font-orbitron font-black text-4xl text-violet tracking-wider mb-3 drop-shadow-[0_0_12px_rgba(124,77,255,0.6)]">
              {{ mind }}
            </div>
            <div class="h-1.5 rounded-full bg-white/10 overflow-hidden mb-3">
              <div class="h-full rounded-full bg-gradient-to-r from-violet to-violet/80 shadow-[0_0_8px_#7c4dff]" :style="{ width: mind + '%' }"></div>
            </div>
            <span class="text-xs font-semibold text-violet/90">↑ +7 this week</span>
          </div>

          <!-- PRODUCTIVITY -->
          <div class="p-5 rounded-2xl border border-mint/30 bg-[#060a1a]/70 backdrop-blur-md shadow-[0_0_20px_rgba(37,245,174,0.08)]">
            <span class="block text-[11px] font-bold tracking-[1.8px] text-muted uppercase mb-3">PRODUCTIVITY</span>
            <div class="font-orbitron font-black text-4xl text-mint tracking-wider mb-3 drop-shadow-[0_0_12px_rgba(37,245,174,0.6)]">
              {{ productivity }}
            </div>
            <div class="h-1.5 rounded-full bg-white/10 overflow-hidden mb-3">
              <div class="h-full rounded-full bg-gradient-to-r from-mint to-mint/80 shadow-[0_0_8px_#25f5ae]" :style="{ width: productivity + '%' }"></div>
            </div>
            <span class="text-xs font-semibold text-mint/90">↑ +12 this week</span>
          </div>

          <!-- SOCIAL -->
          <div class="p-5 rounded-2xl border border-amber-500/30 bg-[#060a1a]/70 backdrop-blur-md shadow-[0_0_20px_rgba(245,158,11,0.08)]">
            <span class="block text-[11px] font-bold tracking-[1.8px] text-muted uppercase mb-3">SOCIAL</span>
            <div class="font-orbitron font-black text-4xl text-amber-400 tracking-wider mb-3 drop-shadow-[0_0_12px_rgba(245,158,11,0.6)]">
              {{ social }}
            </div>
            <div class="h-1.5 rounded-full bg-white/10 overflow-hidden mb-3">
              <div class="h-full rounded-full bg-gradient-to-r from-amber-400 to-amber-500 shadow-[0_0_8px_#f59e0b]" :style="{ width: social + '%' }"></div>
            </div>
            <span class="text-xs font-semibold text-amber-400/90">↓ -2 this week</span>
          </div>
        </div>

        <!-- Weekly Progress Dual Bar Chart -->
        <div class="p-6 rounded-2xl border border-violet/25 bg-[#060a1a]/75 backdrop-blur-xl shadow-[0_0_30px_rgba(124,77,255,0.1)]">
          <div class="flex items-center justify-between mb-8">
            <h3 class="font-orbitron font-extrabold text-sm tracking-[2px] text-text uppercase">
              WEEKLY PROGRESS CHART
            </h3>
            <div class="flex items-center gap-5 text-xs font-semibold text-muted">
              <span class="flex items-center gap-2">
                <span class="w-3 h-3 rounded-sm bg-cyan shadow-[0_0_6px_#00e5ff]"></span>
                XP Earned
              </span>
              <span class="flex items-center gap-2">
                <span class="w-3 h-3 rounded-sm bg-violet shadow-[0_0_6px_#7c4dff]"></span>
                Quests Done
              </span>
            </div>
          </div>

          <!-- Bar Chart Area -->
          <div class="h-44 grid grid-cols-7 gap-3 items-end pt-4 pb-6 border-b border-white/10">
            <div
              v-for="item in weeklyChartData"
              :key="item.day"
              class="flex flex-col items-center h-full justify-end group"
            >
              <div class="w-full flex items-end justify-center gap-1.5 h-full">
                <!-- Cyan XP Bar -->
                <div
                  class="w-5 md:w-7 rounded-t bg-gradient-to-t from-cyan/40 via-cyan to-cyan/90 transition-all duration-300 group-hover:brightness-125 shadow-[0_0_10px_rgba(0,229,255,0.4)]"
                  :style="{ height: item.xp + '%' }"
                  :title="`${item.day} XP: ${item.xp}%`"
                ></div>
                <!-- Violet Quests Bar -->
                <div
                  class="w-5 md:w-7 rounded-t bg-gradient-to-t from-violet/40 via-violet to-violet/90 transition-all duration-300 group-hover:brightness-125 shadow-[0_0_10px_rgba(124,77,255,0.4)]"
                  :style="{ height: item.quests + '%' }"
                  :title="`${item.day} Quests: ${item.quests}%`"
                ></div>
              </div>
              <span class="text-[10px] font-bold tracking-wider text-muted/70 uppercase mt-3">{{ item.day }}</span>
            </div>
          </div>
        </div>

        <!-- Bottom Grid: Daily Summary & System Notifications -->
        <div class="grid grid-cols-1 lg:grid-cols-2 gap-6">
          
          <!-- Daily Summary Box -->
          <div class="p-6 rounded-2xl border border-violet/25 bg-[#060a1a]/75 backdrop-blur-xl shadow-[0_0_30px_rgba(124,77,255,0.1)] flex flex-col justify-between">
            <div class="flex items-center gap-2 mb-4">
              <span class="w-4 h-[2px] bg-cyan"></span>
              <h3 class="font-orbitron font-extrabold text-xs tracking-[2px] text-text uppercase">
                DAILY SUMMARY
              </h3>
            </div>

            <div class="flex flex-col divide-y divide-white/5">
              <div class="flex items-center justify-between py-3">
                <span class="text-muted text-sm font-semibold flex items-center gap-2">
                  <span>⚡</span> XP Earned Today
                </span>
                <span class="font-orbitron font-bold text-cyan text-sm tracking-wider">+280 XP</span>
              </div>

              <div class="flex items-center justify-between py-3">
                <span class="text-muted text-sm font-semibold flex items-center gap-2">
                  <span>✅</span> Quests Completed
                </span>
                <span class="font-orbitron font-bold text-text text-sm tracking-wider">6 / 8</span>
              </div>

              <div class="flex items-center justify-between py-3">
                <span class="text-muted text-sm font-semibold flex items-center gap-2">
                  <span>🌀</span> Active Gates
                </span>
                <span class="font-orbitron font-bold text-violet text-sm tracking-wider">3 Open</span>
              </div>

              <div class="flex items-center justify-between py-3">
                <span class="text-muted text-sm font-semibold flex items-center gap-2">
                  <span>🔥</span> Daily Streak
                </span>
                <span class="font-orbitron font-bold text-mint text-sm tracking-wider">12 Days</span>
              </div>

              <div class="flex items-center justify-between py-3">
                <span class="text-muted text-sm font-semibold flex items-center gap-2">
                  <span>🎯</span> Next Level
                </span>
                <span class="font-orbitron font-bold text-cyan text-sm tracking-wider">680 XP away</span>
              </div>
            </div>
          </div>

          <!-- System Notifications Box -->
          <div class="p-6 rounded-2xl border border-violet/25 bg-[#060a1a]/75 backdrop-blur-xl shadow-[0_0_30px_rgba(124,77,255,0.1)] flex flex-col justify-between">
            <div class="flex items-center gap-2 mb-4">
              <span class="w-4 h-[2px] bg-cyan"></span>
              <h3 class="font-orbitron font-extrabold text-xs tracking-[2px] text-text uppercase">
                SYSTEM NOTIFICATIONS
              </h3>
            </div>

            <div class="flex flex-col gap-4">
              <div v-for="notif in notifications" :key="notif.id" class="flex items-start gap-3">
                <span
                  class="w-2 h-2 rounded-full mt-1.5 shrink-0"
                  :class="{
                    'bg-cyan shadow-[0_0_8px_#00e5ff]': notif.color === 'cyan',
                    'bg-violet shadow-[0_0_8px_#7c4dff]': notif.color === 'violet',
                    'bg-mint shadow-[0_0_8px_#25f5ae]': notif.color === 'mint',
                    'bg-amber-400 shadow-[0_0_8px_#f59e0b]': notif.color === 'orange'
                  }"
                ></span>
                <div>
                  <p class="text-sm text-muted">
                    {{ notif.prefix }}<strong
                      :class="{
                        'text-cyan': notif.color === 'cyan',
                        'text-violet': notif.color === 'violet',
                        'text-mint': notif.color === 'mint',
                        'text-amber-400': notif.color === 'orange'
                      }"
                      class="font-bold"
                    >{{ notif.highlight }}</strong>{{ notif.suffix }}
                  </p>
                  <span class="text-[11px] text-muted/50 mt-0.5 block">{{ notif.timeAgo }}</span>
                </div>
              </div>
            </div>
          </div>

        </div>

      </main>

    </div>
  </div>
</template>
