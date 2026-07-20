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
  <section class="interface section-shell" id="system">
    <p class="section-kicker">System Interface</p>
    <h2>Dashboard Preview</h2>

    <div class="dashboard">
      <div class="terminal-title">
        <p><span aria-hidden="true">></span> Player Status Overview - Active Session</p>
        <div>
          <button class="xp-action-btn" @click="emit('gainXp', 250)">+250 XP</button>
          <button class="xp-action-btn" style="margin-left: 8px" @click="emit('completeQuest')">Finish Quest</button>
        </div>
      </div>

      <div class="stat-grid">
        <article class="stat-card">
          <span>Level</span>
          <strong>{{ props.stats.level }}</strong>
          <div class="meter">
            <i :style="{ width: Math.min(100, Math.round((props.stats.currentXp / props.stats.nextLevelXp) * 100)) + '%' }"></i>
          </div>
        </article>

        <article class="stat-card">
          <span>Total XP</span>
          <strong class="violet">{{ props.stats.totalXp }}</strong>
          <div class="meter violet-meter">
            <i :style="{ width: Math.min(100, Math.round((props.stats.currentXp / props.stats.nextLevelXp) * 100)) + '%' }"></i>
          </div>
        </article>

        <article class="stat-card">
          <span>Quests Done</span>
          <strong>{{ props.stats.questsCompleted }}/{{ props.stats.totalQuests }}</strong>
          <div class="meter">
            <i :style="{ width: Math.min(100, Math.round((props.stats.questsCompleted / props.stats.totalQuests) * 100)) + '%' }"></i>
          </div>
        </article>

        <article class="stat-card">
          <span>Rank</span>
          <strong>{{ props.stats.rank }}</strong>
          <small>{{ props.stats.nextRank }}: {{ props.stats.xpToNextRank }} XP away</small>
        </article>
      </div>

      <div class="dashboard-bottom">
        <div class="chart" aria-label="Weekly activity chart">
          <span
            v-for="item in props.chartData"
            :key="item.day"
            :style="{ height: item.value + '%' }"
            :title="`${item.day}: ${item.value}% Activity`"
            @mouseenter="selectDay(item)"
          >
            <b>{{ item.day }}</b>
          </span>
        </div>

        <div class="activity-list">
          <p><span>Active Gates</span><strong>{{ props.stats.activeGates }} Open</strong></p>
          <p><span>Daily Streak</span><strong>{{ props.stats.dailyStreak }} Days</strong></p>
          <p><span>Top Skill</span><strong>{{ props.stats.topSkill }}</strong></p>
        </div>
      </div>
    </div>
  </section>
</template>
