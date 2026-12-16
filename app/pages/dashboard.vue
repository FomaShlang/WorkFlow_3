<script setup lang="ts">
useHead({ title: 'Обзор — WorkFlow' })
const { items, state, ensureLoaded, load } = useRequests()
const modalOpen = ref(false)
onMounted(ensureLoaded)

const latest = computed(() => [...items.value].sort((a, b) => b.updatedAt.localeCompare(a.updatedAt)).slice(0, 3))
</script>

<template>
  <div class="page">
    <div>
      <h1>Обзор</h1>
      <p class="muted">Общая картина по заявкам команды</p>
    </div>

    <StatsGrid />

    <section class="stack" aria-labelledby="latest-title">
      <div class="section-head">
        <h2 id="latest-title">Последние заявки</h2>
        <BaseButton @click="modalOpen = true">Создать заявку</BaseButton>
      </div>
      <StateBlock v-if="state === 'loading' || state === 'idle'" kind="loading" />
      <StateBlock v-else-if="state === 'error'" kind="error" @retry="load" />
      <StateBlock v-else-if="!latest.length" kind="empty" title="Заявок пока нет" />
      <RequestTable v-else :items="latest" />
    </section>

    <CreateRequestModal v-model:open="modalOpen" />
  </div>
</template>
