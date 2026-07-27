<script setup lang="ts">
import type { ModuleCard } from '../types'

const props = defineProps<{
  modules: ModuleCard[]
}>()
</script>

<template>
  <section class="modules section-shell text-center" id="status">
    <div class="scan-grid" aria-hidden="true"></div>

    <p class="section-kicker mb-3 text-violet font-bold text-xs tracking-[2.4px] uppercase flex items-center justify-center gap-2">
      <span class="w-2 h-2 rounded-full bg-violet animate-pulse"></span>
      CORE MODULES SYSTEM
    </p>
    <h2 class="mb-12 text-text text-3xl md:text-[38px] tracking-[2px] font-black leading-snug drop-shadow-[0_0_20px_rgba(0,229,255,0.2)] font-orbitron">
      SYSTEM CAPABILITIES
    </h2>

    <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 relative z-10">
      <article
        v-for="item in props.modules"
        :key="item.id"
        :id="item.id"
        class="relative min-h-[250px] p-7 md:py-9 md:px-6 rounded-2xl border border-violet/25 bg-[#060a1a]/80 backdrop-blur-xl shadow-[0_0_30px_rgba(124,77,255,0.06)] text-left overflow-hidden transition-all duration-200 hover:-translate-y-1 hover:border-cyan/45 hover:shadow-[0_0_25px_rgba(0,229,255,0.12)] group"
      >
        <!-- Interactive Tech Brackets -->
        <div class="hud-bracket tl !w-2 !h-2 !border-violet/40 group-hover:!border-cyan"></div>
        <div class="hud-bracket br !w-2 !h-2 !border-violet/40 group-hover:!border-cyan"></div>

        <!-- Glowing top line -->
        <div class="absolute inset-x-0 top-0 h-[2px] bg-gradient-to-r from-transparent via-violet/50 to-transparent group-hover:via-cyan/80 transition-all duration-300"></div>

        <!-- Corner decorative grid code -->
        <span class="absolute top-2.5 right-3 text-[7px] font-bold text-muted/30 tracking-widest font-mono select-none uppercase">
          SYS_MOD_0{{ item.icon }}
        </span>

        <!-- Icon container -->
        <div class="w-12 h-12 rounded-xl flex items-center justify-center border border-violet/30 bg-violet/5 text-violet font-orbitron font-black text-xs mb-5 shadow-inner transition-colors duration-200 group-hover:border-cyan/45 group-hover:bg-cyan/5 group-hover:text-cyan group-hover:shadow-[0_0_12px_rgba(0,229,255,0.2)]">
          {{ item.icon }}
        </div>
        
        <!-- Text -->
        <h3 class="text-text font-orbitron font-extrabold text-[15px] tracking-widest group-hover:text-cyan transition-colors duration-150 uppercase">
          {{ item.title }}
        </h3>
        <p class="mt-3 text-muted text-sm leading-relaxed font-medium">
          {{ item.description }}
        </p>
      </article>
    </div>
  </section>
</template>
