<script setup lang="ts">
definePageMeta({ layout: 'public' })
useHead({ title: 'Вход — WorkFlow' })

const email = ref('')
const password = ref('')
const touched = ref(false)
const loading = ref(false)

const emailError = computed(() => touched.value && !/^\S+@\S+\.\S+$/.test(email.value) ? 'Введите корректный email' : '')
const passError = computed(() => touched.value && password.value.length < 6 ? 'Минимум 6 символов' : '')

async function submit() {
  touched.value = true
  if (emailError.value || passError.value) return
  loading.value = true
  await new Promise(r => setTimeout(r, 500)) // mock-авторизация
  loading.value = false
  await navigateTo('/dashboard')
}
</script>

<template>
  <div class="auth">
    <form class="card auth__card" novalidate @submit.prevent="submit">
      <div>
        <h1 style="font-size:24px">С возвращением</h1>
        <p class="muted">Войдите, чтобы продолжить работу</p>
      </div>
      <div class="field">
        <label for="l-email">Рабочая почта</label>
        <input id="l-email" v-model="email" class="input" type="email" autocomplete="email" placeholder="name@company.ru" :aria-invalid="!!emailError">
        <span class="field__error" role="alert">{{ emailError }}</span>
      </div>
      <div class="field">
        <label for="l-pass">Пароль</label>
        <input id="l-pass" v-model="password" class="input" type="password" autocomplete="current-password" placeholder="••••••••" :aria-invalid="!!passError">
        <span class="field__error" role="alert">{{ passError }}</span>
      </div>
      <BaseButton type="submit" :disabled="loading">{{ loading ? 'Входим…' : 'Войти' }}</BaseButton>
      <p class="muted" style="font-size:12px">Это учебная версия: данные не отправляются на сервер.</p>
    </form>
  </div>
</template>
