<script setup lang="ts">
import { ref } from 'vue'
import type { NavLink } from '../types'

const props = defineProps<{
  links: NavLink[]
  activeSection: string
}>()

const emit = defineEmits<{
  (e: 'navigate', sectionId: string): void
}>()

const isMenuOpen = ref(false)

function toggleMenu() {
  isMenuOpen.value = !isMenuOpen.value
}

function handleNavClick(href: string) {
  isMenuOpen.value = false
  const targetId = href.replace('#', '')
  emit('navigate', targetId)
}
</script>

<template>
  <header class="sticky top-0 z-20 h-[72px] flex items-center justify-between px-6 md:px-12 bg-[#0a0c1c]/85 border-b border-violet/30 backdrop-blur-xl">
    <a class="inline-flex items-center gap-3 min-h-[44px]" href="#home" @click.prevent="handleNavClick('#home')" aria-label="REAWAKN home">
      <span class="grid w-9 h-9 place-items-center rounded-lg text-bg bg-gradient-to-r from-cyan to-violet font-orbitron font-black shadow-[0_0_20px_rgba(0,229,255,0.6)]">R</span>
      <span class="font-orbitron font-black text-xl leading-none tracking-[2.4px] text-text">REAWAKN</span>
    </a>

    <button
      class="md:hidden w-10 h-10 p-2 border border-cyan/40 rounded-lg bg-cyan/5 cursor-pointer flex flex-col justify-between"
      type="button"
      :aria-label="isMenuOpen ? 'Close navigation' : 'Open navigation'"
      :aria-expanded="isMenuOpen"
      @click="toggleMenu"
    >
      <span class="w-full h-[2px] bg-cyan transition-all"></span>
      <span class="w-full h-[2px] bg-cyan transition-all"></span>
      <span class="w-full h-[2px] bg-cyan transition-all"></span>
    </button>

    <nav
      class="site-nav flex items-center gap-7 transition-all duration-300 max-md:fixed max-md:top-[72px] max-md:left-0 max-md:right-0 max-md:flex-col max-md:p-6 max-md:bg-[#0a0c1c]/95 max-md:border-b max-md:border-cyan/20 max-md:backdrop-blur-2xl"
      :class="{ 'max-md:hidden': !isMenuOpen, 'max-md:flex': isMenuOpen }"
      aria-label="Primary navigation"
    >
      <a
        v-for="link in props.links"
        :key="link.id"
        :href="link.href"
        class="inline-flex items-center text-xs font-bold tracking-[1.56px] uppercase transition-all duration-200 border-b-2 py-1"
        :class="[
          props.activeSection === link.id
            ? 'text-cyan border-cyan drop-shadow-[0_0_12px_rgba(0,229,255,0.65)]'
            : 'text-muted border-transparent hover:text-cyan hover:border-cyan',
          link.isCta
            ? '!min-h-[38px] px-5 border !border-cyan/50 rounded-md bg-cyan/10 hover:bg-cyan/20 shadow-[0_0_12px_rgba(0,229,255,0.25)]'
            : ''
        ]"
        @click.prevent="handleNavClick(link.href)"
      >
        {{ link.label }}
      </a>
    </nav>
  </header>
</template>
