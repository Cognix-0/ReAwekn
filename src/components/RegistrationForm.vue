<script setup lang="ts">
import { ref, reactive } from 'vue'
import type { RegistrationPayload } from '../types'

const emit = defineEmits<{
  (e: 'submit', payload: RegistrationPayload): void
}>()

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

  if (form.confirmPassword !== form.password) {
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
    emit('submit', { ...form })
  }, 600)
}
</script>

<template>
  <form class="register-panel" :class="{ submitted: isSubmitted }" id="register" @submit.prevent="handleSubmit">
    <div class="panel-accent"></div>
    <div class="panel-heading">
      <span class="signal-bar"></span>
      <div>
        <h2>Player Registration</h2>
        <p>Enter the system to begin your journey</p>
      </div>
    </div>

    <template v-if="!isSubmitted">
      <label>
        <span>Email Address</span>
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
        <span>Password</span>
        <input
          v-model="form.password"
          type="password"
          placeholder="Password"
          autocomplete="new-password"
          :class="{ 'input-error': !!errors.password }"
        />
        <p v-if="errors.password" class="field-error">{{ errors.password }}</p>
      </label>

      <label>
        <span>Confirm Password</span>
        <input
          v-model="form.confirmPassword"
          type="password"
          placeholder="Confirm password"
          autocomplete="new-password"
          :class="{ 'input-error': !!errors.confirmPassword }"
        />
        <p v-if="errors.confirmPassword" class="field-error">{{ errors.confirmPassword }}</p>
      </label>

      <button class="submit-button" type="submit" :disabled="isSubmitting">
        <span>{{ isSubmitting ? 'Authenticating...' : 'Enter System' }}</span>
      </button>

      <p class="signin">Already registered? <a href="#" @click.prevent>Sign In -></a></p>
    </template>

    <div v-else class="success-message">
      <h3>System Activated</h3>
      <p>Welcome, Player. Your profile is ready.</p>
    </div>
  </form>
</template>
