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
  <footer class="grid grid-cols-1 md:grid-cols-[2fr_1fr_1fr] gap-12 max-w-[1440px] mx-auto px-6 md:px-28 py-12 bg-black/30 border-t border-cyan/15">
    <div>
      <a class="inline-flex items-center gap-3 mb-3" href="#home" @click.prevent="handleNavClick('#home')" aria-label="REAWAKN home">
        <span class="grid w-9 h-9 place-items-center rounded-lg text-bg bg-gradient-to-r from-cyan to-violet font-orbitron font-black shadow-[0_0_20px_rgba(0,229,255,0.6)]">R</span>
        <span class="font-orbitron font-black text-xl leading-none tracking-[2.4px] text-text">REAWAKN</span>
      </a>
      <p class="max-w-[250px] m-0 text-muted leading-relaxed text-sm">A personal life operating system. Turn real actions into real growth.</p>
    </div>

    <nav class="grid align-content-start gap-2.5" aria-label="Footer navigation">
      <h2 class="mb-2 text-violet font-orbitron text-xs font-extrabold tracking-[1.54px] uppercase">Navigation</h2>
      <a
        v-for="link in props.links"
        :key="link.id"
        :href="link.href"
        class="text-muted text-sm transition-colors hover:text-cyan"
        @click.prevent="handleNavClick(link.href)"
      >
        {{ link.label }}
      </a>
    </nav>

    <nav class="grid align-content-start gap-2.5" aria-label="System links">
      <h2 class="mb-2 text-violet font-orbitron text-xs font-extrabold tracking-[1.54px] uppercase">System</h2>
      <a href="#" class="text-muted text-sm transition-colors hover:text-cyan" @click.prevent>About ReAwakn</a>
      <a href="#" class="text-muted text-sm transition-colors hover:text-cyan" @click.prevent>How It Works</a>
      <a href="#" class="text-muted text-sm transition-colors hover:text-cyan" @click.prevent>Privacy Policy</a>
      <a href="#" class="text-muted text-sm transition-colors hover:text-cyan" @click.prevent>Terms of Service</a>
    </nav>

    <div class="col-span-full flex flex-col sm:flex-row justify-between gap-5 pt-6 border-t border-white/5 text-muted/55 text-sm">
      <span>Copyright {{ new Date().getFullYear() }} ReAwakn. All systems operational.</span>
      <span class="inline-flex items-center text-cyan">
        <span class="w-1.5 h-1.5 mr-2 rounded-full bg-cyan shadow-[0_0_8px_rgba(0,229,255,0.8)]"></span>
        System Active
      </span>
    </div>
  </footer>
</template>
