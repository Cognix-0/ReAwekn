<script setup lang="ts">
const emit = defineEmits<{
  (e: 'navigate', sectionId: string): void
}>()

function onCtaClick() {
  emit('navigate', 'register')
}
</script>

<template>
  <section class="hero section-shell grid grid-cols-1 lg:grid-cols-[1.1fr_1fr] gap-12 lg:gap-20 items-center min-h-[calc(100vh-72px)] overflow-hidden" id="home">
    <div class="scan-grid" aria-hidden="true"></div>
    
    <div class="hero-copy relative z-10 flex flex-col items-start text-left">
      <!-- High-tech eyebrow kicker -->
      <p class="eyebrow flex items-center gap-2 mb-4 text-violet font-bold text-xs tracking-[2.4px] uppercase">
        <span class="w-8 h-[2px] bg-violet shadow-[0_0_8px_rgba(124,77,255,0.8)]"></span>
        SYSTEM_CONN_OK // SECTOR_44
      </p>
      
      <!-- Styled gradient title with glow -->
      <h1 class="font-orbitron font-black text-5xl md:text-7xl lg:text-[84px] tracking-[5.8px] leading-[0.9] bg-clip-text text-transparent bg-gradient-to-r from-cyan via-violet to-magenta drop-shadow-[0_0_35px_rgba(0,229,255,0.32)]">
        REAWAKN
      </h1>
      
      <p class="tagline mt-5 text-xl md:text-2xl font-black leading-tight text-text/90 tracking-wide uppercase font-orbitron">
        Awaken your system. Level up your life.
      </p>
      
      <p class="hero-text max-w-[480px] my-5 text-sm md:text-[15px] text-muted leading-relaxed font-semibold">
        Turn your daily routines, habits, and productivity targets into permanent upgrades, skills, and progress metrics. Your life is the ascension arena. Start playing.
      </p>

      <!-- Holographic rotating specs label -->
      <div class="flex items-center gap-4 py-3 px-4 rounded-xl border border-white/5 bg-white/[0.02] mb-7 backdrop-blur-md">
        <div class="relative w-8 h-8 flex items-center justify-center">
          <div class="absolute inset-0 rounded-full border border-dashed border-cyan/40 animate-[spin_8s_linear_infinite]"></div>
          <span class="text-cyan font-bold text-xs">⚡</span>
        </div>
        <div class="text-left">
          <span class="block text-[8px] font-bold tracking-widest text-muted/60 uppercase">SYSTEM FREQUENCY</span>
          <span class="font-orbitron text-xs font-black text-cyan tracking-wider">850.44 MHz // SYNCED</span>
        </div>
      </div>

      <a class="primary-button group" href="#register" @click.prevent="onCtaClick">
        Start Your Journey <span class="transition-transform duration-200 group-hover:translate-x-1" aria-hidden="true">></span>
      </a>
    </div>

    <!-- Right Column: Interactive Holographic SVG Orbit + Form Slot -->
    <div class="relative flex items-center justify-center min-h-[460px]">
      <!-- Concentric Holographic rotating SVG rings in background -->
      <div class="absolute inset-0 flex items-center justify-center pointer-events-none opacity-40 lg:opacity-60 scale-95 lg:scale-105 z-0" aria-hidden="true">
        <svg class="w-[450px] aspect-square" viewBox="0 0 200 200">
          <!-- Concentric Circle 1 -->
          <circle cx="100" cy="100" r="85" fill="none" stroke="rgba(0, 229, 255, 0.08)" stroke-width="1"/>
          <!-- Concentric Circle 2 (Dashed, slow rotate) -->
          <circle cx="100" cy="100" r="75" fill="none" stroke="rgba(124, 77, 255, 0.15)" stroke-width="1.2" stroke-dasharray="4,8" class="animate-[spin_40s_linear_infinite]"/>
          <!-- Concentric Circle 3 (Outer details) -->
          <circle cx="100" cy="100" r="62" fill="none" stroke="rgba(255, 63, 183, 0.1)" stroke-width="1" stroke-dasharray="16,4" class="animate-[spin_20s_linear_infinite_reverse]"/>
          
          <!-- Crosshairs -->
          <line x1="100" y1="5" x2="100" y2="195" stroke="rgba(0, 229, 255, 0.04)" stroke-width="0.5" stroke-dasharray="2,2"/>
          <line x1="5" y1="100" x2="195" y2="100" stroke="rgba(0, 229, 255, 0.04)" stroke-width="0.5" stroke-dasharray="2,2"/>
          
          <!-- Outer ticks -->
          <g stroke="rgba(0, 229, 255, 0.2)" stroke-width="1">
            <line x1="100" y1="15" x2="100" y2="22"/>
            <line x1="100" y1="178" x2="100" y2="185"/>
            <line x1="15" y1="100" x2="22" y2="100"/>
            <line x1="178" y1="100" x2="185" y2="100"/>
          </g>

          <!-- Glowing Nodes -->
          <circle cx="100" cy="25" r="2" fill="#00e5ff" class="animate-ping"/>
          <circle cx="165" cy="100" r="1.5" fill="#7c4dff"/>
          <circle cx="35" cy="100" r="1.5" fill="#ff3fb7"/>
        </svg>
      </div>

      <!-- Forefront form component slot -->
      <div class="relative z-10 w-full max-w-[420px]">
        <slot name="form" />
      </div>
    </div>
  </section>
</template>
