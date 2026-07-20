<script setup lang="ts">
import { ref, reactive } from 'vue'
import type { RegistrationPayload } from '../types'

const props = withDefaults(defineProps<{
  showClose?: boolean
}>(), {
  showClose: false
})

const emit = defineEmits<{
  (e: 'submit', payload: RegistrationPayload & { mode: 'login' | 'register' }): void
  (e: 'close'): void
}>()

const authMode = ref<'login' | 'register'>('login')

const form = reactive<RegistrationPayload>({
  email: '',
  password: '',
  confirmPassword: ''
})

const errors = reactive({
  email: '',
  password: '',
  confirmPassword: ''
})

const isSubmitted = ref(false)
const isSubmitting = ref(false)

function toggleMode() {
  authMode.value = authMode.value === 'login' ? 'register' : 'login'
  errors.email = ''
  errors.password = ''
  errors.confirmPassword = ''
  isSubmitted.value = false
}

function validate(): boolean {
  let valid = true
  errors.email = ''
  errors.password = ''
  errors.confirmPassword = ''

  if (!form.email || !form.email.includes('@')) {
    errors.email = 'Please enter a valid email address'
    valid = false
  }

  if (!form.password || form.password.length < 6) {
    errors.password = 'Password must be at least 6 characters'
    valid = false
  }

  if (authMode.value === 'register' && form.confirmPassword !== form.password) {
    errors.confirmPassword = 'Passwords do not match'
    valid = false
  }

  return valid
}

function handleSubmit() {
  if (!validate()) return

  isSubmitting.value = true
  
  setTimeout(() => {
    isSubmitting.value = false
    isSubmitted.value = true
    emit('submit', { ...form, mode: authMode.value })
  }, 800)
}
</script>

<template>
  <form class="register-panel auth-panel" :class="{ submitted: isSubmitted }" id="register" @submit.prevent="handleSubmit">
    <!-- Close Button -->
    <button
      v-if="props.showClose"
      class="auth-close-btn"
      type="button"
      aria-label="Close authorization window"
      @click="emit('close')"
    >
      ✕
    </button>

    <!-- HUD Corner Brackets -->
    <div class="hud-bracket tl" aria-hidden="true"></div>
    <div class="hud-bracket tr" aria-hidden="true"></div>
    <div class="hud-bracket bl" aria-hidden="true"></div>
    <div class="hud-bracket br" aria-hidden="true"></div>

    <!-- Glowing Top Accent Line -->
    <div class="panel-accent"></div>

    <!-- Header Icon -->
    <div class="auth-icon-box" aria-hidden="true">
      <svg viewBox="0 0 24 24" fill="none" class="lock-key-icon">
        <rect x="5" y="10" width="14" height="10" rx="2" fill="url(#lockGrad)" stroke="#00e5ff" stroke-width="1.5"/>
        <path d="M8 10V7a4 4 0 1 1 8 0v3" stroke="#ffd700" stroke-width="2" stroke-linecap="round"/>
        <circle cx="12" cy="14.5" r="1.2" fill="#ffd700"/>
        <path d="M12 15.7V17.5" stroke="#ffd700" stroke-width="1.5" stroke-linecap="round"/>
        <defs>
          <linearGradient id="lockGrad" x1="5" y1="10" x2="19" y2="20" gradientUnits="userSpaceOnUse">
            <stop stop-color="#00e5ff" stop-opacity="0.25"/>
            <stop offset="1" stop-color="#7c4dff" stop-opacity="0.35"/>
          </linearGradient>
        </defs>
      </svg>
    </div>

    <!-- Heading & Subtitle -->
    <div class="auth-heading">
      <h2>{{ authMode === 'login' ? 'SYSTEM AUTHORIZATION' : 'PLAYER REGISTRATION' }}</h2>
      <p>
        {{
          authMode === 'login'
            ? 'Only registered players can access the system. Verify your identity to continue.'
            : 'Enter the system to create your player profile and begin ascension.'
        }}
      </p>
    </div>

    <template v-if="!isSubmitted">
      <!-- Input Fields -->
      <label>
        <span>EMAIL ADDRESS</span>
        <input
          v-model="form.email"
          type="email"
          placeholder="player@reawakn.io"
          autocomplete="email"
          :class="{ 'input-error': !!errors.email }"
        />
        <p v-if="errors.email" class="field-error">{{ errors.email }}</p>
      </label>

      <label>
        <span>PASSWORD</span>
        <input
          v-model="form.password"
          type="password"
          placeholder="••••••••"
          autocomplete="current-password"
          :class="{ 'input-error': !!errors.password }"
        />
        <p v-if="errors.password" class="field-error">{{ errors.password }}</p>
      </label>

      <label v-if="authMode === 'register'">
        <span>CONFIRM PASSWORD</span>
        <input
          v-model="form.confirmPassword"
          type="password"
          placeholder="••••••••"
          autocomplete="new-password"
          :class="{ 'input-error': !!errors.confirmPassword }"
        />
        <p v-if="errors.confirmPassword" class="field-error">{{ errors.confirmPassword }}</p>
      </label>

      <!-- Secure Connection Divider -->
      <div class="secure-divider">
        <span>SECURE CONNECTION</span>
      </div>

      <!-- Action Button -->
      <button class="submit-button auth-submit-btn" type="submit" :disabled="isSubmitting">
        <span>{{ isSubmitting ? 'VERIFYING...' : (authMode === 'login' ? 'ENTER SYSTEM' : 'CREATE ACCOUNT') }}</span>
      </button>

      <!-- Pulsing Status Bar -->
      <div class="status-indicator">
        <span class="pulse-dot"></span>
        <span>
          {{
            isSubmitting
              ? 'Authenticating player identity...'
              : 'Initializing user verification...'
          }}
        </span>
      </div>

      <!-- Toggle Link -->
      <div class="auth-footer">
        <template v-if="authMode === 'login'">
          New player? <a href="#" @click.prevent="toggleMode">Create Account</a>
        </template>
        <template v-else>
          Already registered? <a href="#" @click.prevent="toggleMode">Sign In</a>
        </template>
      </div>
    </template>

    <div v-else class="success-message">
      <h3>{{ authMode === 'login' ? 'ACCESS GRANTED' : 'SYSTEM ACTIVATED' }}</h3>
      <p>Welcome back, Player. System sequence initialized.</p>
    </div>
  </form>
</template>

