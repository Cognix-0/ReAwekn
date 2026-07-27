<script setup lang="ts">
import { ref } from 'vue'
import type { GateItem } from '../types'

const gates = ref<GateItem[]>([
  {
    id: 'g1',
    rank: 'E-RANK',
    icon: '🚶',
    title: 'Walker\'s Beginning',
    description: 'Establish a basic daily walking habit. Complete 7,000 steps for 5 consecutive days to clear this gate.',
    rewardXp: '+150 XP',
    locked: false
  },
  {
    id: 'g2',
    rank: 'C-RANK',
    icon: '📚',
    title: 'Scholar\'s Path',
    description: 'Dedicate 1 hour daily to focused learning for 14 days. Books, courses, or skill practice all count.',
    rewardXp: '+400 XP',
    locked: false
  },
  {
    id: 'g3',
    rank: '★ B-RANK',
    icon: '⚡',
    title: 'Iron Discipline',
    description: 'Complete your full daily routine without skipping for 21 days. A test of true consistency and willpower.',
    rewardXp: '+750 XP',
    locked: false
  },
  {
    id: 'g4',
    rank: '✦ A-RANK',
    icon: '🧠',
    title: 'Mind Fortress',
    description: 'Meditate daily for 30 days, journal every morning, and complete 3 mental skill-building sessions per week.',
    rewardXp: '+1,200 XP',
    locked: false
  },
  {
    id: 'g5',
    rank: '⚔ S-RANK',
    icon: '👑',
    title: 'Shadow Monarch Gate',
    description: 'The ultimate gate. Complete all stats to 80+, clear all lower rank gates, and maintain a 60-day streak.',
    rewardXp: '+5,000 XP',
    locked: false
  },
  {
    id: 'g6',
    rank: 'LOCKED',
    icon: '🔒',
    title: 'Unknown Gate',
    description: 'Reach Level 30 to unlock this gate and discover its secrets.',
    rewardXp: '???',
    locked: true
  }
])
</script>

<template>
  <div class="min-h-screen bg-bg text-text font-rajdhani py-8 px-4 md:px-8">
    <div class="max-w-[1400px] w-full mx-auto flex flex-col gap-6">
      
      <!-- Top Title Bar -->
      <div class="pb-4 border-b border-violet/20">
        <h1 class="font-orbitron font-black text-2xl md:text-3xl text-text tracking-[2.5px] uppercase">
          GATE REGISTRY
        </h1>
        <p class="text-muted text-sm mt-0.5">Accept challenges · Conquer gates · Earn rare rewards</p>
      </div>

      <!-- 6-Gate Cards Grid -->
      <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        <article
          v-for="gate in gates"
          :key="gate.id"
          class="relative p-6 rounded-2xl border bg-[#060a1a]/70 backdrop-blur-md flex flex-col justify-between transition-all duration-200"
          :class="[
            gate.locked
              ? 'border-white/5 opacity-55 hover:opacity-75 shadow-none'
              : 'hover:-translate-y-0.5',
            gate.rank === 'E-RANK' ? 'border-blue-500/20 shadow-[0_0_20px_rgba(59,130,246,0.06)]' : '',
            gate.rank === 'C-RANK' ? 'border-mint/20 shadow-[0_0_20px_rgba(37,245,174,0.06)]' : '',
            gate.rank === '★ B-RANK' ? 'border-cyan/20 shadow-[0_0_20px_rgba(0,229,255,0.06)]' : '',
            gate.rank === '✦ A-RANK' ? 'border-violet/20 shadow-[0_0_20px_rgba(124,77,255,0.06)]' : '',
            gate.rank === '⚔ S-RANK' ? 'border-amber-500/20 shadow-[0_0_20px_rgba(245,158,11,0.06)]' : ''
          ]"
        >
          <!-- Custom HUD brackets -->
          <div v-if="!gate.locked" class="hud-bracket tl !w-2.5 !h-2.5" :class="{ '!border-blue-500': gate.rank === 'E-RANK', '!border-mint': gate.rank === 'C-RANK', '!border-cyan': gate.rank === '★ B-RANK', '!border-violet': gate.rank === '✦ A-RANK', '!border-amber-500': gate.rank === '⚔ S-RANK' }"></div>
          <div v-if="!gate.locked" class="hud-bracket br !w-2.5 !h-2.5" :class="{ '!border-blue-500': gate.rank === 'E-RANK', '!border-mint': gate.rank === 'C-RANK', '!border-cyan': gate.rank === '★ B-RANK', '!border-violet': gate.rank === '✦ A-RANK', '!border-amber-500': gate.rank === '⚔ S-RANK' }"></div>

          <div>
            <!-- Rank Badge -->
            <div class="flex items-center justify-between mb-5">
              <span
                class="px-2.5 py-0.5 text-[9px] font-black tracking-widest rounded uppercase font-orbitron shadow-sm"
                :class="{
                  'bg-blue-600/20 text-blue-400 border border-blue-500/30': gate.rank === 'E-RANK',
                  'bg-mint/15 text-mint border border-mint/30': gate.rank === 'C-RANK',
                  'bg-cyan/15 text-cyan border border-cyan/30': gate.rank === '★ B-RANK',
                  'bg-violet/15 text-violet border border-violet/30': gate.rank === '✦ A-RANK',
                  'bg-amber-500/15 text-amber-400 border border-amber-500/30': gate.rank === '⚔ S-RANK',
                  'bg-white/5 text-muted/65 border border-white/10': gate.locked
                }"
              >
                {{ gate.rank }}
              </span>
            </div>

            <!-- Icon & Title -->
            <div class="flex items-center gap-4 mb-4">
              <span
                class="text-3xl w-14 h-14 rounded-2xl flex items-center justify-center border shadow-inner shrink-0"
                :class="{
                  'border-blue-500/30 bg-blue-500/5 text-blue-400': gate.rank === 'E-RANK',
                  'border-mint/30 bg-mint/5 text-mint': gate.rank === 'C-RANK',
                  'border-cyan/30 bg-cyan/5 text-cyan': gate.rank === '★ B-RANK',
                  'border-violet/30 bg-violet/5 text-violet': gate.rank === '✦ A-RANK',
                  'border-amber-500/30 bg-amber-500/5 text-amber-400': gate.rank === '⚔ S-RANK',
                  'border-white/10 bg-white/5 text-muted/40': gate.locked
                }"
              >
                {{ gate.icon }}
              </span>
              <h3 class="font-orbitron font-black text-[16px] tracking-wide text-text leading-tight uppercase">
                {{ gate.title }}
              </h3>
            </div>

            <!-- Description -->
            <p class="text-muted text-sm leading-relaxed mb-6">
              {{ gate.description }}
            </p>
          </div>

          <!-- Bottom Footer Row -->
          <div class="flex items-end justify-between pt-4 border-t border-white/5 mt-auto">
            <div>
              <span class="block text-[9px] text-muted/50 font-bold uppercase tracking-wider mb-1">REWARD</span>
              <strong
                class="font-orbitron text-sm tracking-wider"
                :class="[
                  gate.locked ? 'text-muted/40' : 'text-cyan drop-shadow-[0_0_6px_rgba(0,229,255,0.4)]'
                ]"
              >
                {{ gate.rewardXp }}
              </strong>
            </div>

            <!-- View details / Locked button -->
            <button
              v-if="!gate.locked"
              type="button"
              class="border rounded-md px-4 py-2 font-orbitron text-[10px] font-extrabold tracking-widest uppercase cursor-pointer transition-all duration-200 hover:scale-105"
              :class="{
                'border-blue-500/50 text-blue-400 hover:bg-blue-500/10 hover:shadow-[0_0_12px_rgba(59,130,246,0.35)]': gate.rank === 'E-RANK',
                'border-mint/50 text-mint hover:bg-mint/10 hover:shadow-[0_0_12px_rgba(37,245,174,0.35)]': gate.rank === 'C-RANK',
                'border-cyan/50 text-cyan hover:bg-cyan/10 hover:shadow-[0_0_12px_rgba(0,229,255,0.35)]': gate.rank === '★ B-RANK',
                'border-violet/50 text-violet hover:bg-violet/10 hover:shadow-[0_0_12px_rgba(124,77,255,0.35)]': gate.rank === '✦ A-RANK',
                'border-amber-500/50 text-amber-400 hover:bg-amber-500/10 hover:shadow-[0_0_12px_rgba(245,158,11,0.35)]': gate.rank === '⚔ S-RANK'
              }"
            >
              VIEW DETAILS
            </button>
            <button
              v-else
              type="button"
              disabled
              class="border border-white/5 bg-white/5 rounded-md px-4 py-2 font-orbitron text-[10px] font-extrabold tracking-widest text-muted/40 uppercase shadow-none cursor-not-allowed"
            >
              LOCKED
            </button>
          </div>
        </article>
      </div>

    </div>
  </div>
</template>
