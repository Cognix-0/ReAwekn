<script setup lang="ts">
import { ref } from 'vue'
import type { SystemMission, SystemGate, SystemNotification } from '../types'

const missions = ref<SystemMission[]>([
  {
    id: 'm1',
    title: 'Morning Workout Streak',
    progress: 85,
    statusText: '17 / 20 days · +200 XP reward',
    icon: '🏃',
    color: 'cyan'
  },
  {
    id: 'm2',
    title: 'Scholar\'s Path — 14 Days',
    progress: 57,
    statusText: '8 / 14 days · +400 XP reward',
    icon: '📖',
    color: 'violet'
  },
  {
    id: 'm3',
    title: 'Daily Meditation Habit',
    progress: 100,
    statusText: '7 / 7 days this week · Complete!',
    icon: '🧘',
    color: 'mint'
  },
  {
    id: 'm4',
    title: 'Communication Training',
    progress: 40,
    statusText: '2 / 5 sessions · +150 XP reward',
    icon: '💬',
    color: 'orange'
  }
])

const activeGates = ref<SystemGate[]>([
  {
    id: 'ag1',
    rank: 'B-RANK',
    title: 'Iron Discipline',
    currentDays: 11,
    totalDays: 21,
    color: 'cyan'
  },
  {
    id: 'ag2',
    rank: 'C-RANK',
    title: 'Scholar\'s Path',
    currentDays: 8,
    totalDays: 14,
    color: 'mint'
  },
  {
    id: 'ag3',
    rank: 'A-RANK',
    title: 'Mind Fortress',
    currentDays: 6,
    totalDays: 30,
    color: 'violet'
  }
])

const notifications = ref<SystemNotification[]>([
  {
    id: 'n1',
    title: 'New Gate Unlocked',
    description: 'Iron Will (B-RANK) is now available in the Gate Registry.',
    timeAgo: '2m ago',
    icon: '⚡',
    color: 'cyan'
  },
  {
    id: 'n2',
    title: 'Weekly Streak Reward',
    description: '7-day streak achieved! Bonus +500 XP added to your total.',
    timeAgo: '1h ago',
    icon: '🏆',
    color: 'violet'
  },
  {
    id: 'n3',
    title: 'Skill Level Up',
    description: 'Communication reached Level 8. New training missions unlocked.',
    timeAgo: '3h ago',
    icon: '🧠',
    color: 'mint'
  },
  {
    id: 'n4',
    title: 'Mission Expiring Soon',
    description: 'Daily reset in 6h - 3 missions still incomplete today.',
    timeAgo: '5h ago',
    icon: '⏰',
    color: 'orange'
  }
])
</script>

<template>
  <div class="min-h-screen bg-bg text-text font-rajdhani py-8 px-4 md:px-8">
    <div class="max-w-[1400px] w-full mx-auto flex flex-col gap-6">
      
      <!-- Top Title Bar -->
      <div class="pb-4 border-b border-violet/20 flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 class="font-orbitron font-black text-2xl md:text-3xl text-text tracking-[2.5px] uppercase">
            SYSTEM CONTROL
          </h1>
          <p class="text-muted text-sm mt-0.5">Central command panel · All modules synchronized</p>
        </div>
        
        <!-- Status Indicator Badge -->
        <div class="flex items-center gap-3 self-start md:self-center">
          <span class="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-cyan/30 bg-cyan/10 font-orbitron text-[10px] font-black tracking-widest text-cyan uppercase shadow-[0_0_12px_rgba(0,229,255,0.2)]">
            <span class="w-2.5 h-2.5 rounded-full bg-cyan animate-pulse"></span>
            ALL SYSTEMS NOMINAL
          </span>
          <span class="text-[10px] text-muted font-bold tracking-widest">v2.4.1</span>
        </div>
      </div>

      <!-- Top Row: 4 Metric Cards -->
      <div class="grid grid-cols-2 lg:grid-cols-4 gap-4">
        
        <!-- Card 1: Player Level -->
        <div class="p-5 rounded-2xl border border-white/5 bg-[#060a1a]/70 relative">
          <span class="text-orange-400 absolute top-5 right-5 text-xl">⚡</span>
          <span class="block text-[10px] text-muted font-bold tracking-wider uppercase mb-1">PLAYER LEVEL</span>
          <strong class="font-orbitron font-black text-4xl text-cyan leading-none block my-1.5">24</strong>
          <span class="text-[10px] text-muted font-semibold">↑ 680 XP to Level 25</span>
        </div>

        <!-- Card 2: Active Gates -->
        <div class="p-5 rounded-2xl border border-white/5 bg-[#060a1a]/70 relative">
          <span class="text-violet absolute top-5 right-5 text-xl">🌀</span>
          <span class="block text-[10px] text-muted font-bold tracking-wider uppercase mb-1">ACTIVE GATES</span>
          <strong class="font-orbitron font-black text-4xl text-violet leading-none block my-1.5">3</strong>
          <span class="text-[10px] text-muted font-semibold">2 in progress · 1 new</span>
        </div>

        <!-- Card 3: Active Missions -->
        <div class="p-5 rounded-2xl border border-white/5 bg-[#060a1a]/70 relative">
          <span class="text-mint absolute top-5 right-5 text-xl">📋</span>
          <span class="block text-[10px] text-muted font-bold tracking-wider uppercase mb-1">ACTIVE MISSIONS</span>
          <strong class="font-orbitron font-black text-4xl text-mint leading-none block my-1.5">8</strong>
          <span class="text-[10px] text-muted font-semibold">5 daily · 3 weekly</span>
        </div>

        <!-- Card 4: Notifications -->
        <div class="p-5 rounded-2xl border border-white/5 bg-[#060a1a]/70 relative">
          <span class="text-orange-400 absolute top-5 right-5 text-xl">🔔</span>
          <span class="block text-[10px] text-muted font-bold tracking-wider uppercase mb-1">NOTIFICATIONS</span>
          <strong class="font-orbitron font-black text-4xl text-orange-400 leading-none block my-1.5">7</strong>
          <span class="text-[10px] text-muted font-semibold">3 high priority</span>
        </div>

      </div>

      <!-- Middle Row Grid (Missions & Gates) -->
      <div class="grid grid-cols-1 lg:grid-cols-2 gap-6">
        
        <!-- Left: Active Missions -->
        <div class="p-6 rounded-2xl border border-violet/20 bg-[#060a1a]/85 backdrop-blur-md relative flex flex-col gap-5">
          <div class="hud-bracket tl !w-2.5 !h-2.5"></div>
          <div class="hud-bracket br !w-2.5 !h-2.5"></div>

          <div class="flex items-center justify-between">
            <div class="flex items-center gap-2">
              <span class="w-3 h-[2px] bg-cyan"></span>
              <h2 class="font-orbitron font-black text-xs tracking-[1.5px] text-text uppercase">ACTIVE MISSIONS</h2>
            </div>
            <span class="px-2 py-0.5 rounded border border-cyan/35 bg-cyan/10 font-orbitron text-[9px] font-bold text-cyan tracking-wider">
              8 Running
            </span>
          </div>

          <div class="flex flex-col gap-4">
            <article
              v-for="mission in missions"
              :key="mission.id"
              class="flex items-center justify-between p-4 rounded-xl border border-white/5 bg-white/[0.01]"
            >
              <div class="flex items-center gap-4 flex-1 mr-4">
                <!-- Icon -->
                <span class="text-xl w-10 h-10 shrink-0 border border-white/10 rounded-lg flex items-center justify-center bg-white/[0.02]">
                  {{ mission.icon }}
                </span>
                
                <!-- Info & Progress Bar -->
                <div class="flex-1 min-w-0">
                  <h3 class="font-orbitron font-extrabold text-[13px] tracking-wide text-text uppercase leading-none mb-2">
                    {{ mission.title }}
                  </h3>
                  <!-- Bar -->
                  <div class="h-1 rounded-full bg-white/10 overflow-hidden">
                    <div
                      class="h-full rounded-full transition-all duration-300"
                      :class="{
                        'bg-cyan shadow-[0_0_6px_#00e5ff]': mission.color === 'cyan',
                        'bg-violet shadow-[0_0_6px_#7c4dff]': mission.color === 'violet',
                        'bg-mint shadow-[0_0_6px_#25f5ae]': mission.color === 'mint',
                        'bg-orange-400 shadow-[0_0_6px_#f59e0b]': mission.color === 'orange'
                      }"
                      :style="{ width: mission.progress + '%' }"
                    ></div>
                  </div>
                  <span class="text-[10px] text-muted/60 font-bold block mt-1.5 uppercase tracking-wider">
                    {{ mission.statusText }}
                  </span>
                </div>
              </div>

              <!-- Percent Badge -->
              <span
                class="font-orbitron font-black text-sm shrink-0 min-w-[32px] text-right"
                :class="{
                  'text-cyan': mission.color === 'cyan',
                  'text-violet': mission.color === 'violet',
                  'text-mint': mission.color === 'mint',
                  'text-orange-400': mission.color === 'orange'
                }"
              >
                {{ mission.progress }}%
              </span>
            </article>
          </div>
        </div>

        <!-- Right: Active Gates -->
        <div class="p-6 rounded-2xl border border-violet/20 bg-[#060a1a]/85 backdrop-blur-md relative flex flex-col gap-5 justify-between">
          <div class="hud-bracket tl !w-2.5 !h-2.5"></div>
          <div class="hud-bracket br !w-2.5 !h-2.5"></div>

          <div>
            <div class="flex items-center justify-between mb-5">
              <div class="flex items-center gap-2">
                <span class="w-3 h-[2px] bg-cyan"></span>
                <h2 class="font-orbitron font-black text-xs tracking-[1.5px] text-text uppercase">ACTIVE GATES</h2>
              </div>
              <span class="px-2 py-0.5 rounded border border-violet/35 bg-violet/10 font-orbitron text-[9px] font-bold text-violet tracking-wider">
                3 Open
              </span>
            </div>

            <!-- Active Gates timeline row list -->
            <div class="flex flex-col gap-4">
              <article
                v-for="gate in activeGates"
                :key="gate.id"
                class="flex items-center justify-between p-4 rounded-xl border border-white/5 bg-white/[0.01]"
              >
                <div class="flex items-center gap-4 flex-1 mr-4">
                  <!-- Rank Badge -->
                  <span
                    class="px-2 py-0.5 rounded font-orbitron font-bold text-[9px] border tracking-wider shrink-0"
                    :class="{
                      'bg-cyan/15 text-cyan border-cyan/30': gate.color === 'cyan',
                      'bg-mint/15 text-mint border-mint/30': gate.color === 'mint',
                      'bg-violet/15 text-violet border-violet/30': gate.color === 'violet'
                    }"
                  >
                    {{ gate.rank }}
                  </span>
                  
                  <!-- Info & Bar -->
                  <div class="flex-1 min-w-0">
                    <h3 class="font-orbitron font-black text-[13px] tracking-wide text-text uppercase leading-none mb-2">
                      {{ gate.title }}
                    </h3>
                    <div class="h-1 rounded-full bg-white/10 overflow-hidden">
                      <div
                        class="h-full rounded-full transition-all duration-300"
                        :class="{
                          'bg-cyan shadow-[0_0_6px_#00e5ff]': gate.color === 'cyan',
                          'bg-mint shadow-[0_0_6px_#25f5ae]': gate.color === 'mint',
                          'bg-violet shadow-[0_0_6px_#7c4dff]': gate.color === 'violet'
                        }"
                        :style="{ width: (gate.currentDays / gate.totalDays) * 100 + '%' }"
                      ></div>
                    </div>
                  </div>
                </div>

                <!-- Days fraction -->
                <span class="font-orbitron font-bold text-xs text-muted/65 shrink-0 whitespace-nowrap">
                  {{ gate.currentDays }} / {{ gate.totalDays }} days
                </span>
              </article>
            </div>
          </div>

          <!-- Total Gate Rewards Footer -->
          <div class="flex items-end justify-between pt-5 border-t border-white/5 mt-4">
            <span class="text-sm font-semibold text-muted">Total gate rewards pending</span>
            <span class="font-orbitron font-black text-xl text-cyan drop-shadow-[0_0_8px_#00e5ff] tracking-wide">
              +2,350 XP
            </span>
          </div>

        </div>

      </div>

      <!-- Bottom Row Grid (Terminal Log & Notifications) -->
      <div class="grid grid-cols-1 lg:grid-cols-2 gap-6">
        
        <!-- Left: Terminal Log emulator -->
        <div class="rounded-2xl border border-violet/20 bg-[#020512]/95 backdrop-blur-md shadow-inner overflow-hidden relative">
          <!-- Header Bar with window dots -->
          <div class="px-5 py-3 border-b border-white/5 flex items-center justify-between bg-black/45">
            <div class="flex items-center gap-2">
              <span class="w-2.5 h-2.5 rounded-full bg-[#ff5f56]"></span>
              <span class="w-2.5 h-2.5 rounded-full bg-[#ffbd2e]"></span>
              <span class="w-2.5 h-2.5 rounded-full bg-[#27c93f]"></span>
            </div>
            <span class="font-orbitron font-bold text-[9px] tracking-wider text-muted/60 uppercase">
              REAWAKN SYSTEM LOG v2.4.1
            </span>
          </div>

          <!-- Console Text Area -->
          <div class="p-5 font-mono text-[11px] leading-relaxed text-[#a0aec0] flex flex-col gap-1.5 h-[230px] overflow-y-auto">
            <div><span class="text-cyan">sys@reawakn:~$</span> boot --player-session</div>
            <div class="text-emerald-400">✔ Player profile loaded - Shadow Player [LV.24]</div>
            <div class="text-emerald-400">✔ Syncing mission database... 8 active missions found</div>
            <div class="text-emerald-400">✔ Gate registry loaded - 3 gates open</div>
            <div class="text-amber-400">⚠ Mission "Communication Training" - low progress detected</div>
            <div class="text-[#805ad5]">→ New gate available: Iron Will [B-RANK]</div>
            <div class="text-emerald-400">✔ Skill sync complete - 5 skills tracked</div>
            <div class="text-emerald-400">✔ Weekly XP bonus unlocked: +500 XP</div>
            <div class="text-[#718096]">→ Daily reset in 06:42:17 - complete pending tasks</div>
            <div><span class="text-cyan">sys@reawakn:~$</span> <span class="animate-pulse bg-cyan text-cyan">█</span></div>
          </div>
        </div>

        <!-- Right: System Notifications -->
        <div class="p-6 rounded-2xl border border-violet/20 bg-[#060a1a]/85 backdrop-blur-md relative flex flex-col gap-4">
          <div class="hud-bracket tl !w-2.5 !h-2.5"></div>
          <div class="hud-bracket br !w-2.5 !h-2.5"></div>

          <div class="flex items-center justify-between">
            <div class="flex items-center gap-2">
              <span class="w-3 h-[2px] bg-cyan"></span>
              <h2 class="font-orbitron font-black text-xs tracking-[1.5px] text-text uppercase">SYSTEM NOTIFICATIONS</h2>
            </div>
            <span class="px-2 py-0.5 rounded border border-orange-500/35 bg-orange-500/10 font-orbitron text-[9px] font-bold text-orange-400 tracking-wider">
              7 New
            </span>
          </div>

          <div class="flex flex-col gap-3">
            <article
              v-for="notif in notifications"
              :key="notif.id"
              class="flex items-start justify-between p-3 rounded-xl border border-white/5 bg-white/[0.01]"
            >
              <div class="flex items-start gap-3">
                <!-- Icon -->
                <span
                  class="text-[13px] w-7 h-7 rounded flex items-center justify-center border shrink-0 mt-0.5"
                  :class="{
                    'border-cyan/30 bg-cyan/5 text-cyan': notif.color === 'cyan',
                    'border-violet/30 bg-violet/5 text-violet': notif.color === 'violet',
                    'border-mint/30 bg-mint/5 text-mint': notif.color === 'mint',
                    'border-orange/30 bg-orange/5 text-orange-400': notif.color === 'orange'
                  }"
                >
                  {{ notif.icon }}
                </span>
                
                <div>
                  <h4 class="font-orbitron font-extrabold text-[12px] tracking-wider text-text uppercase leading-none mb-1">
                    {{ notif.title }}
                  </h4>
                  <p class="text-[11px] text-muted leading-relaxed">
                    {{ notif.description }}
                  </p>
                </div>
              </div>

              <!-- Time -->
              <span class="text-[9px] text-muted/40 font-bold shrink-0 whitespace-nowrap mt-0.5 ml-2 uppercase">
                {{ notif.timeAgo }}
              </span>
            </article>
          </div>
        </div>

      </div>

    </div>
  </div>
</template>
