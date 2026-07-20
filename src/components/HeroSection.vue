<script setup lang="ts">
const emit = defineEmits<{
  (e: 'navigate', sectionId: string): void
}>()

function onCtaClick() {
  emit('navigate', 'register')
}
</script>

<template>
  <section class="hero section-shell" id="home">
    <div class="scan-grid" aria-hidden="true"></div>
    
    <div class="hero-copy">
      <p class="eyebrow"><span></span>System Online</p>
      <h1>REAWAKN</h1>
      <p class="tagline">Awaken your system.<br>Level up your life.</p>
      <p class="hero-text">
        Turn your daily actions into progress, skills, and real growth. Your life is the game. Start playing.
      </p>
      <a class="primary-button" href="#register" @click.prevent="onCtaClick">
        Start Your Journey <span aria-hidden="true">></span>
      </a>
    </div>

    <slot name="form" />
  </section>
</template>
