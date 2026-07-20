<script setup lang="ts">
import { ref } from 'vue'
import type { PlayerStats, ActivityDay } from '../types'

const props = defineProps<{
  stats: PlayerStats
  chartData: ActivityDay[]
}>()

const emit = defineEmits<{
  (e: 'gainXp', amount: number): void
  (e: 'completeQuest'): void
}>()

const activeDay = ref<ActivityDay | null>(null)

function selectDay(day: ActivityDay) {
  activeDay.value = day
}
</script>

<template>
  <section class="interface w-full bg-black/20 text-center py-20 md:py-24" id="system">
    <div class="max-w-[1100px] mx-auto px-6">
      <p class="section-kicker mb-4 text-violet font-bold text-xs tracking-[2.4px] uppercase">System Interface</p>
      <h2 class="mb-10 text-text text-3xl md:text-4xl tracking-wider leading-snug drop-shadow-[0_0_20px_rgba(0,229,255,0.2)]">
        Dashboard Preview
      </h2>

      <div class="dashboard p-8 rounded-2xl border border-violet/30 bg-white/[0.035] backdrop-blur-xl shadow-[0_0_40px_rgba(124,77,255,0.14),inset_0_0_30px_rgba(0,0,0,0.28)] text-left">
        <div class="terminal-title flex items-center justify-between mb-5 text-violet font-orbitron text-xs font-extrabold tracking-[1.76px] uppercase">
          <p><span class="text-cyan" aria-hidden="true">></span> Player Status Overview - Active Session</p>
          <div class="flex items-center gap-2">
            <button class="bg-cyan/10 border border-cyan text-cyan rounded px-2.5 py-1 font-orbitron text-[11px] font-bold cursor-pointer transition-all hover:bg-cyan/25 hover:scale-105" @click="emit('gainXp', 250)">+250 XP</button>
            <button class="bg-cyan/10 border border-cyan text-cyan rounded px-2.5 py-1 font-orbitron text-[11px] font-bold cursor-pointer transition-all hover:bg-cyan/25 hover:scale-105" @click="emit('completeQuest')">Finish Quest</button>
          </div>
        </div>

        <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <article class="stat-card p-4 rounded-xl border border-white/10 bg-white/[0.055] min-h-[116px]">
            <span class="block text-muted text-xs font-bold tracking-wider uppercase">Level</span>
            <strong class="block my-2 text-cyan font-orbitron text-2xl uppercase leading-snug">{{ props.stats.level }}</strong>
            <div class="h-1.5 overflow-hidden rounded-full bg-white/10">
              <i class="block h-full rounded-full bg-gradient-to-r from-cyan to-violet shadow-[0_0_8px_rgba(0,229,255,0.5)] transition-all duration-400" :style="{ width: Math.min(100, Math.round((props.stats.currentXp / props.stats.nextLevelXp) * 100)) + '%' }"></i>
            </div>
          </article>

          <article class="stat-card p-4 rounded-xl border border-white/10 bg-white/[0.055] min-h-[116px]">
            <span class="block text-muted text-xs font-bold tracking-wider uppercase">Total XP</span>
            <strong class="block my-2 text-violet font-orbitron text-2xl uppercase leading-snug">{{ props.stats.totalXp }}</strong>
            <div class="h-1.5 overflow-hidden rounded-full bg-white/10">
              <i class="block h-full rounded-full bg-gradient-to-r from-violet to-cyan shadow-[0_0_8px_rgba(124,77,255,0.5)] transition-all duration-400" :style="{ width: Math.min(100, Math.round((props.stats.currentXp / props.stats.nextLevelXp) * 100)) + '%' }"></i>
            </div>
          </article>

          <article class="stat-card p-4 rounded-xl border border-white/10 bg-white/[0.055] min-h-[116px]">
            <span class="block text-muted text-xs font-bold tracking-wider uppercase">Quests Done</span>
            <strong class="block my-2 text-cyan font-orbitron text-2xl uppercase leading-snug">{{ props.stats.questsCompleted }}/{{ props.stats.totalQuests }}</strong>
            <div class="h-1.5 overflow-hidden rounded-full bg-white/10">
              <i class="block h-full rounded-full bg-gradient-to-r from-cyan to-violet shadow-[0_0_8px_rgba(0,229,255,0.5)] transition-all duration-400" :style="{ width: Math.min(100, Math.round((props.stats.questsCompleted / props.stats.totalQuests) * 100)) + '%' }"></i>
            </div>
          </article>

          <article class="stat-card p-4 rounded-xl border border-white/10 bg-white/[0.055] min-h-[116px]">
            <span class="block text-muted text-xs font-bold tracking-wider uppercase">Rank</span>
            <strong class="block my-2 text-cyan font-orbitron text-2xl uppercase leading-snug">{{ props.stats.rank }}</strong>
            <small class="text-violet text-xs tracking-wide">{{ props.stats.nextRank }}: {{ props.stats.xpToNextRank }} XP away</small>
          </article>
        </div>

        <div class="grid grid-cols-1 md:grid-cols-[2fr_1fr] gap-4 mt-4">
          <div class="h-[150px] grid grid-cols-7 items-end gap-2 p-4 pb-7 border border-white/10 rounded-xl bg-white/[0.055]" aria-label="Weekly activity chart">
            <span
              v-for="item in props.chartData"
              :key="item.day"
              class="relative min-h-[18px] rounded-t-sm bg-gradient-to-b from-cyan/95 to-violet/75 transition-all duration-300 hover:from-mint hover:to-cyan cursor-pointer"
              :style="{ height: item.value + '%' }"
              :title="`${item.day}: ${item.value}% Activity`"
              @mouseenter="selectDay(item)"
            >
              <b class="absolute left-1/2 -bottom-5 -translate-x-1/2 text-muted text-[10px] font-semibold tracking-wider">{{ item.day }}</b>
            </span>
          </div>

          <div class="p-4 border border-white/10 rounded-xl bg-white/[0.055] flex flex-col justify-between">
            <p class="flex justify-between items-center text-muted text-sm pb-3.5 border-b border-white/10"><span>Active Gates</span><strong class="text-cyan font-orbitron text-xs font-bold whitespace-nowrap">{{ props.stats.activeGates }} Open</strong></p>
            <p class="flex justify-between items-center text-muted text-sm py-3.5 border-b border-white/10"><span>Daily Streak</span><strong class="text-cyan font-orbitron text-xs font-bold whitespace-nowrap">{{ props.stats.dailyStreak }} Days</strong></p>
            <p class="flex justify-between items-center text-muted text-sm pt-3.5"><span>Top Skill</span><strong class="text-cyan font-orbitron text-xs font-bold whitespace-nowrap">{{ props.stats.topSkill }}</strong></p>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>
