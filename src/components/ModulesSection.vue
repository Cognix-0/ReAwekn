<script setup lang="ts">
import type { ModuleCard } from '../types'

const props = defineProps<{
  modules: ModuleCard[]
}>()
</script>

<template>
  <section class="modules section-shell text-center" id="status">
    <p class="section-kicker mb-4 text-violet font-bold text-xs tracking-[2.4px] uppercase">Core Modules</p>
    <h2 class="mb-10 text-text text-3xl md:text-4xl tracking-wider leading-snug drop-shadow-[0_0_20px_rgba(0,229,255,0.2)]">
      Your System Capabilities
    </h2>

    <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
      <article
        v-for="item in props.modules"
        :key="item.id"
        :id="item.id"
        class="relative min-h-[230px] p-8 md:py-10 md:px-6 rounded-2xl border border-violet/30 bg-white/[0.035] backdrop-blur-xl shadow-[0_0_40px_rgba(124,77,255,0.14),inset_0_0_30px_rgba(0,0,0,0.28)] text-left overflow-hidden transition-all duration-200 hover:-translate-y-1 hover:border-cyan/50 hover:shadow-[0_0_30px_rgba(0,229,255,0.2)] before:content-[''] before:absolute before:inset-x-0 before:top-0 before:h-[2px] before:bg-gradient-to-r before:from-transparent before:via-cyan before:to-transparent before:opacity-65"
      >
        <span class="grid w-12 h-12 place-items-center mb-5 border border-cyan/30 rounded-xl text-cyan bg-cyan/10 font-orbitron font-extrabold text-xs">
          {{ item.icon }}
        </span>
        <h3 class="text-cyan font-orbitron text-sm tracking-widest">{{ item.title }}</h3>
        <p class="mt-3.5 text-muted text-base leading-relaxed">{{ item.description }}</p>
      </article>
    </div>
  </section>
</template>
