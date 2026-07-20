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
  <header class="site-header">
    <a class="brand" href="#home" @click.prevent="handleNavClick('#home')" aria-label="REAWAKN home">
      <span class="brand-mark">R</span>
      <span class="brand-name">REAWAKN</span>
    </a>

    <button
      class="nav-toggle"
      type="button"
      :aria-label="isMenuOpen ? 'Close navigation' : 'Open navigation'"
      :aria-expanded="isMenuOpen"
      @click="toggleMenu"
    >
      <span></span>
      <span></span>
      <span></span>
    </button>

    <nav class="site-nav" :class="{ open: isMenuOpen }" aria-label="Primary navigation">
      <a
        v-for="link in props.links"
        :key="link.id"
        :href="link.href"
        :class="{
          active: props.activeSection === link.id,
          'nav-cta': link.isCta
        }"
        @click.prevent="handleNavClick(link.href)"
      >
        {{ link.label }}
      </a>
    </nav>
  </header>
</template>
