<script setup lang="ts">
import type { ModuleCard } from '../types'

const props = defineProps<{
  modules: ModuleCard[]
}>()
</script>

<template>
  <section class="modules section-shell" id="status">
    <p class="section-kicker">Core Modules</p>
    <h2>Your System Capabilities</h2>

    <div class="module-grid">
      <article
        v-for="item in props.modules"
        :key="item.id"
        :id="item.id"
        class="module-card"
      >
        <span class="module-icon">{{ item.icon }}</span>
        <h3>{{ item.title }}</h3>
        <p>{{ item.description }}</p>
      </article>
    </div>
  </section>
</template>
