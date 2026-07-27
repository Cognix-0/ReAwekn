<script setup lang="ts">
import { ref, computed } from 'vue'
import type { SkillItem } from '../types'

const skills = ref<SkillItem[]>([
  {
    id: 's1',
    name: 'Discipline',
    icon: '🎯',
    subtitle: 'CORE · MENTAL',
    description: 'Consistency in habits, routines, and resisting distractions under pressure.',
    level: 12,
    currentXp: 8500,
    maxXp: 10000,
    color: 'cyan'
  },
  {
    id: 's2',
    name: 'Communication',
    icon: '💬',
    subtitle: 'SOCIAL · INTERPERSONAL',
    description: 'Clear expression, active listening, and persuasive speaking ability.',
    level: 8,
    currentXp: 7200,
    maxXp: 10000,
    color: 'violet'
  },
  {
    id: 's3',
    name: 'Focus',
    icon: '⚡',
    subtitle: 'MENTAL · PRODUCTIVITY',
    description: 'Ability to sustain deep, uninterrupted attention on complex tasks.',
    level: 7,
    currentXp: 6000,
    maxXp: 10000,
    color: 'mint'
  },
  {
    id: 's4',
    name: 'Physical Endurance',
    icon: '💪',
    subtitle: 'VITALITY · BODY',
    description: 'Cardiovascular capacity, stamina, and sustained physical output.',
    level: 9,
    currentXp: 7000,
    maxXp: 10000,
    color: 'orange'
  },
  {
    id: 's5',
    name: 'Knowledge Absorption',
    icon: '📖',
    subtitle: 'MIND · LEARNING',
    description: 'Speed and retention of reading, studying, and learning new information.',
    level: 6,
    currentXp: 5500,
    maxXp: 10000,
    color: 'blue'
  },
  {
    id: 's6',
    name: 'Emotional Resilience',
    icon: '🧘',
    subtitle: 'MENTAL · SOCIAL',
    description: 'Managing stress, setbacks, and recovering quickly from adversity.',
    level: 5,
    currentXp: 4200,
    maxXp: 10000,
    color: 'pink'
  }
])

const topSkills = computed(() => {
  return [...skills.value].sort((a, b) => b.level - a.level).slice(0, 2)
})

const totalSkillXp = computed(() => {
  return skills.value.reduce((sum, s) => sum + s.currentXp, 0)
})

const avgLevel = computed(() => {
  const sum = skills.value.reduce((s, item) => s + item.level, 0)
  return (sum / skills.value.length).toFixed(1)
})

// Hexagon vertex calculator for Skill Radar SVG
const radarPoints = computed(() => {
  // Vertices mapping values 0 to 1 based on level/15
  // Vertex 0: Discipline (Lv 12/15 = 0.8) -> (100, 100 - 80 * 0.8)
  // Vertex 1: Comm (Lv 8/15 = 0.53) -> (100 + 69 * 0.53, 100 - 40 * 0.53)
  // Vertex 2: Focus (Lv 7/15 = 0.46) -> (100 + 69 * 0.46, 100 + 40 * 0.46)
  // Vertex 3: Physical (Lv 9/15 = 0.6) -> (100, 100 + 80 * 0.6)
  // Vertex 4: Novice/Resilience (Lv 5/15 = 0.33) -> (100 - 69 * 0.33, 100 + 40 * 0.33)
  // Vertex 5: Mot./Knowledge (Lv 6/15 = 0.4) -> (100 - 69 * 0.4, 100 - 40 * 0.4)
  
  const cx = 100
  const cy = 100
  const rMax = 70
  
  // Normalized skill values
  const v0 = skills.value[0].level / 15
  const v1 = skills.value[1].level / 15
  const v2 = skills.value[2].level / 15
  const v3 = skills.value[3].level / 15
  const v4 = skills.value[5].level / 15
  const v5 = skills.value[4].level / 15
  
  // Hexagon angles in radians (starting from -PI/2 for top vertex)
  const a0 = -Math.PI / 2
  const a1 = -Math.PI / 6
  const a2 = Math.PI / 6
  const a3 = Math.PI / 2
  const a4 = (5 * Math.PI) / 6
  const a5 = (7 * Math.PI) / 6
  
  const p0 = `${cx + rMax * v0 * Math.cos(a0)},${cy + rMax * v0 * Math.sin(a0)}`
  const p1 = `${cx + rMax * v1 * Math.cos(a1)},${cy + rMax * v1 * Math.sin(a1)}`
  const p2 = `${cx + rMax * v2 * Math.cos(a2)},${cy + rMax * v2 * Math.sin(a2)}`
  const p3 = `${cx + rMax * v3 * Math.cos(a3)},${cy + rMax * v3 * Math.sin(a3)}`
  const p4 = `${cx + rMax * v4 * Math.cos(a4)},${cy + rMax * v4 * Math.sin(a4)}`
  const p5 = `${cx + rMax * v5 * Math.cos(a5)},${cy + rMax * v5 * Math.sin(a5)}`
  
  return `${p0} ${p1} ${p2} ${p3} ${p4} ${p5}`
})
</script>

<template>
  <div class="min-h-screen bg-bg text-text font-rajdhani py-8 px-4 md:px-8">
    <div class="max-w-[1400px] w-full mx-auto flex flex-col gap-6">
      
      <!-- Top Title Bar -->
      <div class="pb-4 border-b border-violet/20">
        <h1 class="font-orbitron font-black text-2xl md:text-3xl text-text tracking-[2.5px] uppercase">
          SKILL TREE
        </h1>
        <p class="text-muted text-sm mt-0.5">Track, level up, and master your real-world abilities</p>
      </div>

      <!-- Main Layout -->
      <div class="grid grid-cols-1 lg:grid-cols-[1fr_360px] gap-6">
        
        <!-- Left Side: Skills Cards List -->
        <div class="flex flex-col gap-4">
          <article
            v-for="skill in skills"
            :key="skill.id"
            class="relative flex items-center justify-between p-5 rounded-2xl border bg-[#060a1a]/70 backdrop-blur-md transition-all duration-200 hover:-translate-y-0.5"
            :class="{
              'border-cyan/30 shadow-[0_0_20px_rgba(0,229,255,0.08)]': skill.color === 'cyan',
              'border-violet/30 shadow-[0_0_20px_rgba(124,77,255,0.08)]': skill.color === 'violet',
              'border-mint/30 shadow-[0_0_20px_rgba(37,245,174,0.08)]': skill.color === 'mint',
              'border-amber-500/30 shadow-[0_0_20px_rgba(245,158,11,0.08)]': skill.color === 'orange',
              'border-blue-500/30 shadow-[0_0_20px_rgba(59,130,246,0.08)]': skill.color === 'blue',
              'border-pink-500/30 shadow-[0_0_20px_rgba(244,63,94,0.08)]': skill.color === 'pink'
            }"
          >
            <!-- Custom Corner Bracket overlays -->
            <div class="hud-bracket tl !w-2.5 !h-2.5" :class="{ '!border-violet': skill.color === 'violet', '!border-mint': skill.color === 'mint', '!border-amber-500': skill.color === 'orange', '!border-blue-500': skill.color === 'blue', '!border-pink-500': skill.color === 'pink' }"></div>
            <div class="hud-bracket br !w-2.5 !h-2.5" :class="{ '!border-violet': skill.color === 'violet', '!border-mint': skill.color === 'mint', '!border-amber-500': skill.color === 'orange', '!border-blue-500': skill.color === 'blue', '!border-pink-500': skill.color === 'pink' }"></div>

            <div class="flex items-center gap-5 flex-1 mr-4">
              <!-- Glow Icon Box -->
              <div
                class="w-14 h-14 shrink-0 rounded-2xl border flex items-center justify-center text-2xl shadow-inner"
                :class="{
                  'border-cyan/40 bg-cyan/10 text-cyan': skill.color === 'cyan',
                  'border-violet/40 bg-violet/10 text-violet': skill.color === 'violet',
                  'border-mint/40 bg-mint/10 text-mint': skill.color === 'mint',
                  'border-orange/40 bg-orange/10 text-orange-400': skill.color === 'orange',
                  'border-blue/40 bg-blue/10 text-blue-400': skill.color === 'blue',
                  'border-pink/40 bg-pink/10 text-pink-400': skill.color === 'pink'
                }"
              >
                {{ skill.icon }}
              </div>

              <!-- Info & Progress -->
              <div class="flex-1 min-w-0">
                <div class="flex items-baseline gap-2">
                  <h3
                    class="font-orbitron font-extrabold text-[15px] tracking-wide"
                    :class="{
                      'text-cyan': skill.color === 'cyan',
                      'text-violet': skill.color === 'violet',
                      'text-mint': skill.color === 'mint',
                      'text-orange-400': skill.color === 'orange',
                      'text-blue-400': skill.color === 'blue',
                      'text-pink-400': skill.color === 'pink'
                    }"
                  >
                    {{ skill.name }}
                  </h3>
                  <span class="text-[10px] font-bold text-muted/65 uppercase tracking-wider">{{ skill.subtitle }}</span>
                </div>
                <p class="text-muted text-sm mt-1 mb-3 line-clamp-1 leading-relaxed">{{ skill.description }}</p>
                
                <!-- Progress Bar -->
                <div>
                  <div class="h-1.5 rounded-full bg-white/10 overflow-hidden">
                    <div
                      class="h-full rounded-full transition-all duration-300"
                      :class="{
                        'bg-cyan shadow-[0_0_8px_#00e5ff]': skill.color === 'cyan',
                        'bg-violet shadow-[0_0_8px_#7c4dff]': skill.color === 'violet',
                        'bg-mint shadow-[0_0_8px_#25f5ae]': skill.color === 'mint',
                        'bg-amber-400 shadow-[0_0_8px_#f59e0b]': skill.color === 'orange',
                        'bg-blue-500 shadow-[0_0_8px_#3b82f6]': skill.color === 'blue',
                        'bg-pink-500 shadow-[0_0_8px_#f43f5e]': skill.color === 'pink'
                      }"
                      :style="{ width: (skill.currentXp / skill.maxXp) * 100 + '%' }"
                    ></div>
                  </div>
                  <div class="flex justify-between items-center text-[10px] text-muted/50 font-bold mt-1.5 uppercase tracking-wider">
                    <span>Progress</span>
                    <span>{{ skill.currentXp.toLocaleString() }} / {{ skill.maxXp.toLocaleString() }} XP</span>
                  </div>
                </div>
              </div>
            </div>

            <!-- Level Indicator Badge -->
            <div class="text-right shrink-0 min-w-[70px]">
              <span
                class="font-orbitron font-black text-3xl tracking-wider leading-none"
                :class="{
                  'text-cyan': skill.color === 'cyan',
                  'text-violet': skill.color === 'violet',
                  'text-mint': skill.color === 'mint',
                  'text-orange-400': skill.color === 'orange',
                  'text-blue-400': skill.color === 'blue',
                  'text-pink-400': skill.color === 'pink'
                }"
              >
                {{ skill.level }}
              </span>
              <span class="block text-[9px] text-muted font-bold tracking-widest mt-0.5 uppercase">LEVEL</span>
            </div>
          </article>
        </div>

        <!-- Right Side: Radar & Analytics -->
        <div class="flex flex-col gap-6">
          
          <!-- Skill Radar chart box -->
          <div class="p-5 rounded-2xl border border-violet/25 bg-[#060a1a]/85 backdrop-blur-xl shadow-[0_0_30px_rgba(124,77,255,0.1)] text-center relative">
            <div class="hud-bracket tl !w-2.5 !h-2.5"></div>
            <div class="hud-bracket br !w-2.5 !h-2.5"></div>

            <div class="flex items-center gap-2 mb-6">
              <span class="w-3 h-[2px] bg-cyan"></span>
              <h3 class="font-orbitron font-extrabold text-xs tracking-[2px] text-text uppercase">
                SKILL RADAR
              </h3>
            </div>

            <!-- Radar chart SVG -->
            <div class="w-full flex items-center justify-center py-2">
              <svg class="w-full max-w-[250px] aspect-square" viewBox="0 0 200 200">
                <!-- Outer Hexagon Grid -->
                <polygon points="100,20 169,60 169,140 100,180 31,140 31,60" fill="none" stroke="rgba(124,77,255,0.18)" stroke-width="1.5"/>
                <!-- Inner Hexagon Grid level 75% -->
                <polygon points="100,40 152,70 152,130 100,160 48,130 48,70" fill="none" stroke="rgba(124,77,255,0.12)" stroke-width="1"/>
                <!-- Inner Hexagon Grid level 50% -->
                <polygon points="100,60 135,80 135,120 100,140 65,120 65,80" fill="none" stroke="rgba(124,77,255,0.12)" stroke-width="1"/>
                <!-- Inner Hexagon Grid level 25% -->
                <polygon points="100,80 117,90 117,110 100,120 83,110 83,90" fill="none" stroke="rgba(124,77,255,0.1)" stroke-width="1"/>
                
                <!-- Axis lines -->
                <line x1="100" y1="100" x2="100" y2="20" stroke="rgba(124,77,255,0.15)" stroke-width="1" stroke-dasharray="2,2"/>
                <line x1="100" y1="100" x2="169" y2="60" stroke="rgba(124,77,255,0.15)" stroke-width="1" stroke-dasharray="2,2"/>
                <line x1="100" y1="100" x2="169" y2="140" stroke="rgba(124,77,255,0.15)" stroke-width="1" stroke-dasharray="2,2"/>
                <line x1="100" y1="100" x2="100" y2="180" stroke="rgba(124,77,255,0.15)" stroke-width="1" stroke-dasharray="2,2"/>
                <line x1="100" y1="100" x2="31" y2="140" stroke="rgba(124,77,255,0.15)" stroke-width="1" stroke-dasharray="2,2"/>
                <line x1="100" y1="100" x2="31" y2="60" stroke="rgba(124,77,255,0.15)" stroke-width="1" stroke-dasharray="2,2"/>

                <!-- Active Area polygon shape with cyan/violet gradient fill -->
                <polygon :points="radarPoints" fill="rgba(0, 229, 255, 0.16)" stroke="#00e5ff" stroke-width="1.8" filter="url(#glow)"/>
                
                <!-- Dot vertices markers -->
                <circle cx="100" cy="30" r="3" fill="#00e5ff" class="shadow-lg"/>
                <circle cx="160" cy="65" r="3" fill="#7c4dff"/>
                <circle cx="160" cy="135" r="3" fill="#25f5ae"/>
                <circle cx="100" cy="170" r="3" fill="#f59e0b"/>
                <circle cx="40" cy="135" r="3" fill="#f43f5e"/>
                <circle cx="40" cy="65" r="3" fill="#3b82f6"/>
                
                <!-- Labels -->
                <text x="100" y="14" fill="#9bb8d1" font-size="7" font-weight="bold" font-family="Orbitron" text-anchor="middle">DISCIPLINE</text>
                <text x="175" y="60" fill="#9bb8d1" font-size="7" font-weight="bold" font-family="Orbitron" text-anchor="start">COMM.</text>
                <text x="175" y="146" fill="#9bb8d1" font-size="7" font-weight="bold" font-family="Orbitron" text-anchor="start">FOCUS</text>
                <text x="100" y="190" fill="#9bb8d1" font-size="7" font-weight="bold" font-family="Orbitron" text-anchor="middle">PHYSICAL</text>
                <text x="25" y="146" fill="#9bb8d1" font-size="7" font-weight="bold" font-family="Orbitron" text-anchor="end">NOVA</text>
                <text x="25" y="60" fill="#9bb8d1" font-size="7" font-weight="bold" font-family="Orbitron" text-anchor="end">MOT.</text>
                
                <defs>
                  <filter id="glow" x="-20%" y="-20%" width="140%" height="140%">
                    <feGaussianBlur stdDeviation="3" result="blur"/>
                    <feComposite in="SourceGraphic" in2="blur" operator="over"/>
                  </filter>
                </defs>
              </svg>
            </div>
          </div>

          <!-- Top Skills box -->
          <div class="p-5 rounded-2xl border border-violet/25 bg-[#060a1a]/85 backdrop-blur-xl shadow-[0_0_30px_rgba(124,77,255,0.1)] relative">
            <div class="hud-bracket tl !w-2.5 !h-2.5"></div>
            <div class="hud-bracket br !w-2.5 !h-2.5"></div>

            <div class="flex items-center gap-2 mb-4">
              <span class="w-3 h-[2px] bg-cyan"></span>
              <h3 class="font-orbitron font-extrabold text-xs tracking-[2px] text-text uppercase">
                TOP SKILLS
              </h3>
            </div>

            <!-- Dynamic top skills rows -->
            <div class="flex flex-col gap-3">
              <article
                v-for="ts in topSkills"
                :key="ts.id"
                class="flex items-center justify-between p-3.5 rounded-xl border border-white/5 bg-white/[0.02]"
              >
                <div class="flex items-center gap-3.5">
                  <span class="text-xl w-8 h-8 rounded-lg bg-white/5 border border-white/10 flex items-center justify-center">
                    {{ ts.icon }}
                  </span>
                  <div>
                    <h4 class="font-orbitron font-bold text-xs tracking-wider" :class="ts.color === 'cyan' ? 'text-cyan' : 'text-orange-400'">
                      {{ ts.name.toUpperCase() }}
                    </h4>
                    <span class="text-[10px] font-bold text-muted/60 mt-0.5 block">
                      {{ ts.currentXp.toLocaleString() }} XP • Lv.{{ ts.level }}
                    </span>
                  </div>
                </div>
                <div class="font-orbitron font-bold text-xs text-cyan pr-1">
                  LV.{{ ts.level }}
                </div>
              </article>
            </div>
          </div>

          <!-- Overall Stats Summary Panel -->
          <div class="p-5 rounded-2xl border border-violet/25 bg-[#060a1a]/85 backdrop-blur-xl shadow-[0_0_30px_rgba(124,77,255,0.1)] flex flex-col gap-3.5">
            <div class="flex justify-between items-center text-sm font-semibold">
              <span class="text-muted">Total Skills</span>
              <span class="font-orbitron font-black text-cyan text-sm tracking-wider">6 Tracked</span>
            </div>
            <div class="w-full h-[1px] bg-white/5"></div>
            <div class="flex justify-between items-center text-sm font-semibold">
              <span class="text-muted">Avg Level</span>
              <span class="font-orbitron font-black text-cyan text-sm tracking-wider">{{ avgLevel }}</span>
            </div>
            <div class="w-full h-[1px] bg-white/5"></div>
            <div class="flex justify-between items-center text-sm font-semibold">
              <span class="text-muted">Total Skill XP</span>
              <span class="font-orbitron font-black text-cyan text-sm tracking-wider">{{ totalSkillXp.toLocaleString() }}</span>
            </div>
          </div>

        </div>

      </div>

    </div>
  </div>
</template>
