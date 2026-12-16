<script setup lang="ts">
useHead({ title: 'Профиль — WorkFlow' })

const form = reactive({ name: currentUser.name, email: currentUser.email, notifyEmail: true, notifyCritical: true })
const saved = ref(false)
const baseline = ref(JSON.stringify(form))
const changed = computed(() => JSON.stringify(form) !== baseline.value)

function save() {
  baseline.value = JSON.stringify(form)
  saved.value = true
  setTimeout(() => { saved.value = false }, 2500)
}
</script>

<template>
  <div class="page">
    <div>
      <h1>Профиль</h1>
      <p class="muted">Личные данные и настройки уведомлений</p>
    </div>

    <div class="two-col">
      <section class="card stack" aria-label="Сотрудник">
        <span class="avatar" style="width:64px;height:64px;font-size:22px" aria-hidden="true">{{ initials(form.name) }}</span>
        <div>
          <h2>{{ form.name }}</h2>
          <p class="muted">{{ currentUser.role }}</p>
          <p class="muted">{{ currentUser.team }}</p>
        </div>
      </section>

      <form class="card stack" @submit.prevent="save">
        <div class="field">
          <label for="p-name">Имя</label>
          <input id="p-name" v-model="form.name" class="input" required>
        </div>
        <div class="field">
          <label for="p-email">Email</label>
          <input id="p-email" v-model="form.email" class="input" type="email" required>
        </div>
        <div class="field">
          <label for="p-role">Роль</label>
          <input id="p-role" class="input" :value="currentUser.role" disabled>
        </div>
        <label class="toggle"><input v-model="form.notifyEmail" type="checkbox"> Уведомления на почту</label>
        <label class="toggle"><input v-model="form.notifyCritical" type="checkbox"> Сразу сообщать о критичных заявках</label>
        <div style="display:flex;gap:12px;align-items:center;flex-wrap:wrap">
          <BaseButton type="submit" :disabled="!changed || !form.name.trim()">Сохранить</BaseButton>
          <span v-if="saved" class="muted" role="status">Изменения сохранены</span>
        </div>
      </form>
    </div>
  </div>
</template>
