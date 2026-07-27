<script setup lang="ts">
import { ref, computed } from 'vue'
import type { QuestItem, CompletedQuestItem } from '../types'

const dailyMissions = ref<QuestItem[]>([
  {
    id: 'd1',
    title: 'Morning workout — 30 min',
    xp: 120,
    difficulty: 'Easy',
    category: 'Vitality',
    completed: false
  },
  {
    id: 'd2',
    title: 'Read 20 pages',
    xp: 30,
    difficulty: 'Easy',
    category: 'Mind',
    completed: true
  },
  {
    id: 'd3',
    title: 'Deep work session — 2h',
    xp: 150,
    difficulty: 'Medium',
    category: 'Productivity',
    completed: false
  },
  {
    id: 'd4',
    title: 'Meditate 15 minutes',
    xp: 25,
    difficulty: 'Easy',
    category: 'Mind',
    completed: true
  },
  {
    id: 'd5',
    title: 'Call a friend or family',
    xp: 100,
    difficulty: 'Easy',
    category: 'Social',
    completed: false
  }
])

const weeklyGoals = ref<QuestItem[]>([
  {
    id: 'w1',
    title: 'Complete 5-day workout streak',
    xp: 200,
    difficulty: 'Hard',
    category: 'Vitality',
    completed: false
  },
  {
    id: 'w2',
    title: 'Finish a book this week',
    xp: 150,
    difficulty: 'Medium',
    category: 'Mind',
    completed: false
  },
  {
    id: 'w3',
    title: 'Plan next week\'s schedule',
    xp: 100,
    difficulty: 'Easy',
    category: 'Productivity',
    completed: true
  },
  {
    id: 'w4',
    title: 'Attend a social event',
    xp: 120,
    difficulty: 'Medium',
    category: 'Social',
    completed: false
  }
])

const completedQuests = ref<CompletedQuestItem[]>([
  {
    id: 'c1',
    title: 'Morning run — 5km',
    xp: 50,
    timeAgo: 'Yesterday'
  },
  {
    id: 'c2',
    title: 'Deep work — 3 hours',
    xp: 120,
    timeAgo: 'Yesterday'
  },
  {
    id: 'c3',
    title: 'Learn new vocab — 10 words',
    xp: 40,
    timeAgo: '2 days ago'
  },
  {
    id: 'c4',
    title: 'Cold shower challenge',
    xp: 50,
    timeAgo: '3 days ago'
  },
  {
    id: 'c5',
    title: 'No phone for 4 hours',
    xp: 80,
    timeAgo: '4 days ago'
  }
])

const availableRewardXp = computed(() => {
  const dailyUncompletedXp = dailyMissions.value
    .filter((q) => !q.completed)
    .reduce((sum, q) => sum + q.xp, 0)
  const weeklyUncompletedXp = weeklyGoals.value
    .filter((q) => !q.completed)
    .reduce((sum, q) => sum + q.xp, 0)
  return dailyUncompletedXp + weeklyUncompletedXp
})

function toggleQuest(quest: QuestItem) {
  quest.completed = !quest.completed
}
</script>

<template>
  <div class="min-h-screen bg-bg text-text font-rajdhani py-8 px-4 md:px-8">
    <div class="max-w-[1400px] w-full mx-auto flex flex-col gap-6">
      
      <!-- Top Title & Reward Badge Row -->
      <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-violet/20">
        <div>
          <h1 class="font-orbitron font-black text-2xl md:text-3xl text-text tracking-[2.5px] uppercase">
            QUEST LOG
          </h1>
          <p class="text-muted text-sm mt-0.5">Daily missions · Weekly goals · Completed history</p>
        </div>
        
        <!-- Glowing Reward Badge -->
        <div class="relative p-4 rounded-xl border border-cyan/30 bg-[#060a1a]/85 backdrop-blur-md shadow-[0_0_20px_rgba(0,229,255,0.2)] flex flex-col items-center justify-center min-w-[140px] text-center">
          <div class="hud-bracket tl !w-2.5 !h-2.5"></div>
          <div class="hud-bracket tr !w-2.5 !h-2.5"></div>
          <div class="hud-bracket bl !w-2.5 !h-2.5"></div>
          <div class="hud-bracket br !w-2.5 !h-2.5"></div>
          
          <span class="font-orbitron font-black text-cyan text-xl tracking-wider drop-shadow-[0_0_8px_rgba(0,229,255,0.6)]">
            +{{ availableRewardXp }} XP
          </span>
          <span class="block text-[9px] text-cyan/70 font-orbitron font-bold tracking-widest mt-1 uppercase">
            AVAILABLE REWARD
          </span>
        </div>
      </div>

      <!-- 3-Column Quest Board Layout -->
      <div class="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        <!-- DAILY MISSIONS COLUMN -->
        <div class="flex flex-col gap-4">
          <div class="flex items-center justify-between px-3 py-1.5 border-b border-cyan/25">
            <h2 class="font-orbitron font-bold text-xs tracking-[1.8px] text-cyan uppercase">DAILY MISSIONS</h2>
            <span class="px-2 py-0.5 text-[10px] font-bold rounded bg-cyan/15 text-cyan border border-cyan/30 uppercase tracking-wider">
              {{ dailyMissions.length }} Tasks
            </span>
          </div>

          <div class="flex flex-col gap-3">
            <article
              v-for="quest in dailyMissions"
              :key="quest.id"
              class="relative flex items-start gap-4 p-4 rounded-xl border border-cyan/15 bg-white/[0.025] transition-all hover:bg-white/[0.04] hover:border-cyan/35"
            >
              <!-- Checkbox -->
              <button
                type="button"
                class="w-6 h-6 shrink-0 mt-0.5 rounded border flex items-center justify-center font-bold text-xs cursor-pointer transition-all duration-200"
                :class="quest.completed
                  ? 'bg-cyan border-cyan text-bg shadow-[0_0_10px_rgba(0,229,255,0.5)]'
                  : 'border-cyan/45 bg-transparent text-transparent hover:border-cyan hover:shadow-[0_0_8px_rgba(0,229,255,0.25)]'"
                @click="toggleQuest(quest)"
              >
                {{ quest.completed ? '✓' : '' }}
              </button>

              <!-- Quest Details -->
              <div class="flex-1">
                <h3
                  class="font-semibold text-[15px] text-text transition-all"
                  :class="{ 'line-through text-muted/65': quest.completed }"
                >
                  {{ quest.title }}
                </h3>
                <div class="flex items-center gap-2 mt-2">
                  <span class="px-2 py-0.5 text-[9px] font-bold tracking-wider rounded bg-cyan/10 text-cyan uppercase">
                    +{{ quest.xp }} XP
                  </span>
                  <span class="px-1.5 py-0.5 text-[9px] font-bold tracking-wider rounded bg-white/5 text-muted uppercase">
                    {{ quest.difficulty }}
                  </span>
                  <span class="px-1.5 py-0.5 text-[9px] font-bold tracking-wider rounded bg-white/5 text-muted/60 uppercase">
                    {{ quest.category }}
                  </span>
                </div>
              </div>
            </article>
          </div>
        </div>

        <!-- WEEKLY GOALS COLUMN -->
        <div class="flex flex-col gap-4">
          <div class="flex items-center justify-between px-3 py-1.5 border-b border-violet/25">
            <h2 class="font-orbitron font-bold text-xs tracking-[1.8px] text-violet uppercase">WEEKLY GOALS</h2>
            <span class="px-2 py-0.5 text-[10px] font-bold rounded bg-violet/15 text-violet border border-violet/30 uppercase tracking-wider">
              {{ weeklyGoals.length }} Goals
            </span>
          </div>

          <div class="flex flex-col gap-3">
            <article
              v-for="quest in weeklyGoals"
              :key="quest.id"
              class="relative flex items-start gap-4 p-4 rounded-xl border border-violet/15 bg-white/[0.025] transition-all hover:bg-white/[0.04] hover:border-violet/35"
            >
              <!-- Checkbox -->
              <button
                type="button"
                class="w-6 h-6 shrink-0 mt-0.5 rounded border flex items-center justify-center font-bold text-xs cursor-pointer transition-all duration-200"
                :class="quest.completed
                  ? 'bg-violet border-violet text-bg shadow-[0_0_10px_rgba(124,77,255,0.5)]'
                  : 'border-violet/45 bg-transparent text-transparent hover:border-violet hover:shadow-[0_0_8px_rgba(124,77,255,0.25)]'"
                @click="toggleQuest(quest)"
              >
                {{ quest.completed ? '✓' : '' }}
              </button>

              <!-- Quest Details -->
              <div class="flex-1">
                <h3
                  class="font-semibold text-[15px] text-text transition-all"
                  :class="{ 'line-through text-muted/65': quest.completed }"
                >
                  {{ quest.title }}
                </h3>
                <div class="flex items-center gap-2 mt-2">
                  <span class="px-2 py-0.5 text-[9px] font-bold tracking-wider rounded bg-violet/10 text-violet uppercase">
                    +{{ quest.xp }} XP
                  </span>
                  <span class="px-1.5 py-0.5 text-[9px] font-bold tracking-wider rounded bg-white/5 text-muted uppercase">
                    {{ quest.difficulty }}
                  </span>
                  <span class="px-1.5 py-0.5 text-[9px] font-bold tracking-wider rounded bg-white/5 text-muted/60 uppercase">
                    {{ quest.category }}
                  </span>
                </div>
              </div>
            </article>
          </div>
        </div>

        <!-- COMPLETED HISTORY COLUMN -->
        <div class="flex flex-col gap-4">
          <div class="flex items-center justify-between px-3 py-1.5 border-b border-white/10">
            <h2 class="font-orbitron font-bold text-xs tracking-[1.8px] text-muted/80 uppercase">COMPLETED</h2>
            <span class="px-2 py-0.5 text-[10px] font-bold rounded bg-white/5 text-muted/70 border border-white/10 uppercase tracking-wider">
              {{ completedQuests.length }} Total
            </span>
          </div>

          <div class="flex flex-col gap-3">
            <article
              v-for="quest in completedQuests"
              :key="quest.id"
              class="relative flex items-start gap-4 p-4 rounded-xl border border-white/5 bg-white/[0.01] hover:bg-white/[0.02]"
            >
              <!-- Checked Checkbox -->
              <div class="w-6 h-6 shrink-0 mt-0.5 rounded border border-white/20 bg-white/10 text-muted/60 flex items-center justify-center font-bold text-xs">
                ✓
              </div>

              <!-- Quest Details -->
              <div class="flex-1">
                <h3 class="font-semibold text-[15px] text-muted/60 line-through">
                  {{ quest.title }}
                </h3>
                <div class="flex items-center gap-2 mt-2">
                  <span class="px-2 py-0.5 text-[9px] font-bold tracking-wider rounded bg-white/5 text-muted/50 uppercase">
                    +{{ quest.xp }} XP
                  </span>
                  <span class="text-[10px] text-muted/40 font-semibold lowercase">
                    {{ quest.timeAgo }}
                  </span>
                </div>
              </div>
            </article>
          </div>
        </div>

      </div>

    </div>
  </div>
</template>
