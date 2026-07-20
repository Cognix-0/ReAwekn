<script setup lang="ts">
import type { NavLink } from '../types'

const props = defineProps<{
  links: NavLink[]
}>()

const emit = defineEmits<{
  (e: 'navigate', sectionId: string): void
}>()

function handleNavClick(href: string) {
  const targetId = href.replace('#', '')
  emit('navigate', targetId)
}
</script>

<template>
  <footer class="site-footer">
    <div>
      <a class="brand footer-brand" href="#home" @click.prevent="handleNavClick('#home')" aria-label="REAWAKN home">
        <span class="brand-mark">R</span>
        <span class="brand-name">REAWAKN</span>
      </a>
      <p>A personal life operating system. Turn real actions into real growth.</p>
    </div>

    <nav aria-label="Footer navigation">
      <h2>Navigation</h2>
      <a
        v-for="link in props.links"
        :key="link.id"
        :href="link.href"
        @click.prevent="handleNavClick(link.href)"
      >
        {{ link.label }}
      </a>
    </nav>

    <nav aria-label="System links">
      <h2>System</h2>
      <a href="#" @click.prevent>About ReAwakn</a>
      <a href="#" @click.prevent>How It Works</a>
      <a href="#" @click.prevent>Privacy Policy</a>
      <a href="#" @click.prevent>Terms of Service</a>
    </nav>

    <div class="footer-bottom">
      <span>Copyright {{ new Date().getFullYear() }} ReAwakn. All systems operational.</span>
      <span class="system-active">System Active</span>
    </div>
  </footer>
</template>
