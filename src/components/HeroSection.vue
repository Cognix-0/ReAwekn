<script setup lang="ts">
const emit = defineEmits<{
  (e: 'navigate', sectionId: string): void
}>()

function onCtaClick() {
  emit('navigate', 'register')
}
</script>

<template>
  <section class="hero section-shell grid grid-cols-1 lg:grid-cols-[1fr_420px] gap-12 lg:gap-20 items-center min-h-[calc(100vh-72px)] overflow-hidden" id="home">
    <div class="scan-grid" aria-hidden="true"></div>
    
    <div class="hero-copy relative z-10">
      <p class="eyebrow flex items-center gap-2 mb-4 text-violet font-bold text-xs tracking-[2.4px] uppercase">
        <span class="w-6 h-[2px] bg-violet shadow-[0_0_8px_rgba(124,77,255,0.8)]"></span>
        System Online
      </p>
      <h1 class="font-orbitron font-black text-5xl md:text-7xl lg:text-8xl tracking-[4.8px] leading-[0.95] drop-shadow-[0_0_28px_rgba(0,229,255,0.24)]">
        REAWAKN
      </h1>
      <p class="tagline mt-4 text-2xl md:text-3xl font-bold leading-tight text-text">
        Awaken your system.<br>Level up your life.
      </p>
      <p class="hero-text max-w-md my-6 text-lg md:text-xl text-muted leading-relaxed">
        Turn your daily actions into progress, skills, and real growth. Your life is the game. Start playing.
      </p>
      <a class="primary-button" href="#register" @click.prevent="onCtaClick">
        Start Your Journey <span aria-hidden="true">></span>
      </a>
    </div>

    <slot name="form" />
  </section>
</template>
