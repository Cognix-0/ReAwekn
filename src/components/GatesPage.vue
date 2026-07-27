<script setup lang="ts">
import { ref, onMounted, onUnmounted } from 'vue'
import type { GateItem } from '../types'

const gates = ref<GateItem[]>([
  {
    id: 'g1',
    rank: 'E-RANK',
    icon: '🚶',
    title: 'Walker\'s Beginning',
    description: 'Establish a basic daily walking habit. Complete 7,000 steps for 5 consecutive days to clear this gate.',
    fullDescription: 'Start your ascension with a simple physical routine. Building foundational habits is the key to unlocking higher tiers.',
    requirements: [
      'Walk at least 7,000 steps daily for 5 consecutive days',
      'Track step count using a fitness app or device',
      'Drink at least 2 liters of water daily during this period'
    ],
    rewardXp: '+150 XP',
    locked: false
  },
  {
    id: 'g2',
    rank: 'C-RANK',
    icon: '📚',
    title: 'Scholar\'s Path',
    description: 'Dedicate 1 hour daily to focused learning for 14 days. Books, courses, or skill practice all count.',
    fullDescription: 'Expand your intellectual capacity. Consistent mental exercises form the bedrock of rapid level ascension.',
    requirements: [
      'Spend 1 hour daily on focused learning (no multitasking)',
      'Read a book, watch a technical course, or practice a cognitive skill',
      'Take summarized notes for every session completed'
    ],
    rewardXp: '+400 XP',
    locked: false
  },
  {
    id: 'g3',
    rank: '★ B-RANK',
    icon: '⚡',
    title: 'Iron Discipline',
    description: 'Complete your full daily routine without skipping for 21 days. A test of true consistency and willpower.',
    fullDescription: 'Consistency is the difference between a novice and a master. Eliminate skipped days and execute your routine.',
    requirements: [
      'Execute your full daily morning and evening routines without failure',
      'Log habit completion status before 11 PM each night',
      'Limit leisure screen time to under 2 hours daily for 21 days'
    ],
    rewardXp: '+750 XP',
    locked: false
  },
  {
    id: 'g4',
    rank: '✦ A-RANK',
    icon: '🧠',
    title: 'Mind Fortress',
    description: 'Meditate daily for 30 days, journal every morning, and complete 3 mental skill-building sessions per week.',
    fullDescription: 'Forge an unbreakable mental foundation. This gate demands consistency, self-reflection, and active pursuit of cognitive growth over 30 full days.',
    requirements: [
      'Meditate for at least 15 minutes every single day for 30 days',
      'Write a morning journal entry every day (minimum 5 sentences)',
      'Complete 3 mental skill-building sessions per week (reading, puzzles, learning)',
      'Avoid social media for the first 2 hours after waking for all 30 days'
    ],
    rewardXp: '+1,200 XP',
    locked: false
  },
  {
    id: 'g5',
    rank: '⚔ S-RANK',
    icon: '👑',
    title: 'Shadow Monarch Gate',
    description: 'The ultimate gate. Complete all stats to 80+, clear all lower rank gates, and maintain a 60-day streak.',
    fullDescription: 'The ultimate test of a player. Synchronize all dimensions of life — physical, mental, and productive — to achieve monarch status.',
    requirements: [
      'Maintain all metric scores (Vitality, Mind, Productivity) at 80% or above',
      'Successfully clear all previous rank gates (E, C, B, A)',
      'Keep a daily habit log streak active for 60 consecutive days'
    ],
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

const selectedGate = ref<GateItem | null>(null)

function openGateDetails(gate: GateItem) {
  if (gate.locked) return
  selectedGate.value = gate
}

function closeGateDetails() {
  selectedGate.value = null
}

function handleKeydown(e: KeyboardEvent) {
  if (e.key === 'Escape' && selectedGate.value) {
    closeGateDetails()
  }
}

onMounted(() => {
  window.addEventListener('keydown', handleKeydown)
})

onUnmounted(() => {
  window.removeEventListener('keydown', handleKeydown)
})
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
              @click="openGateDetails(gate)"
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

    <!-- Gate Details Popup Overlay Modal -->
    <Transition name="auth-modal">
      <div
        v-if="selectedGate"
        class="fixed inset-0 z-[1000] grid place-items-center p-6 bg-[#030617]/85 backdrop-blur-md overflow-y-auto"
        @click.self="closeGateDetails"
      >
        <div class="relative w-full max-w-[500px] p-8 md:p-9 rounded-[18px] border border-cyan/25 bg-[#060a1a]/90 backdrop-blur-xl shadow-card-glow">
          <!-- Close Button -->
          <button
            class="auth-close-btn"
            type="button"
            aria-label="Close gate details"
            @click="closeGateDetails"
          >
            ✕
          </button>

          <!-- HUD Corner Brackets -->
          <div class="hud-bracket tl" aria-hidden="true"></div>
          <div class="hud-bracket tr" aria-hidden="true"></div>
          <div class="hud-bracket bl" aria-hidden="true"></div>
          <div class="hud-bracket br" aria-hidden="true"></div>

          <!-- Top glowing accent line -->
          <div class="panel-accent"></div>

          <!-- Rank outline badge -->
          <div class="mb-5 flex justify-start">
            <span
              class="px-2.5 py-0.5 text-[9px] font-black tracking-widest rounded border font-orbitron uppercase"
              :class="{
                'bg-blue-600/10 text-blue-400 border-blue-500/30': selectedGate.rank === 'E-RANK',
                'bg-mint/10 text-mint border-mint/30': selectedGate.rank === 'C-RANK',
                'bg-cyan/10 text-cyan border-cyan/30': selectedGate.rank === '★ B-RANK',
                'bg-violet/10 text-violet border-violet/30': selectedGate.rank === '✦ A-RANK',
                'bg-amber-500/10 text-amber-400 border-amber-500/30': selectedGate.rank === '⚔ S-RANK'
              }"
            >
              {{ selectedGate.rank }} GATE
            </span>
          </div>

          <!-- Title & Description -->
          <h2 class="font-orbitron font-black text-2xl text-text tracking-wide mb-3 uppercase leading-tight">
            {{ selectedGate.title }}
          </h2>
          <p class="text-muted text-sm leading-relaxed mb-6">
            {{ selectedGate.fullDescription || selectedGate.description }}
          </p>

          <!-- Completion Requirements -->
          <div class="mb-7">
            <h3 class="font-orbitron font-extrabold text-[11px] tracking-[1.8px] text-violet uppercase mb-4">
              COMPLETION REQUIREMENTS
            </h3>
            <div class="flex flex-col gap-3.5">
              <div
                v-for="(req, index) in selectedGate.requirements"
                :key="index"
                class="flex items-start gap-3.5"
              >
                <!-- Custom Hex index circle -->
                <span class="w-6 h-6 rounded border border-cyan/40 bg-cyan/10 text-cyan flex items-center justify-center font-orbitron font-bold text-[10px] shrink-0">
                  0{{ index + 1 }}
                </span>
                <span class="text-muted text-sm leading-relaxed">{{ req }}</span>
              </div>
            </div>
          </div>

          <!-- Footer details and Accept -->
          <div class="flex items-center justify-between pt-5 border-t border-white/5">
            <div>
              <span class="block text-[9px] text-muted/50 font-bold uppercase tracking-wider mb-1">COMPLETION REWARD</span>
              <strong class="font-orbitron text-lg tracking-wider text-cyan drop-shadow-[0_0_8px_#00e5ff]">
                {{ selectedGate.rewardXp }}
              </strong>
            </div>

            <button
              class="primary-button !min-h-[48px] px-8 shadow-cyan-glow tracking-[1.5px]"
              type="button"
              @click="closeGateDetails"
            >
              ACCEPT GATE
            </button>
          </div>
        </div>
      </div>
    </Transition>
  </div>
</template>
