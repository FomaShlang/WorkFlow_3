<script setup lang="ts">
import type { ApiRequestPage } from '~/types/api'
const { data } = await useFetch<ApiRequestPage>('/api/requests', { query: { pageSize: 100 } })
const stats = computed(() => {
  const items = data.value?.items ?? []
  return { total: data.value?.total ?? 0, inProgress: items.filter(r => r.status === 'in_progress').length, urgent: items.filter(r => r.priority === 'critical' || r.priority === 'high').length, resolved: items.filter(r => r.status === 'resolved' || r.status === 'closed').length }
})
</script>

<template>
  <div class="grid grid--stats">
    <StatCard label="Всего заявок" :value="stats.total" hint="За всё время" />
    <StatCard label="В работе" :value="stats.inProgress" hint="Активные сейчас" />
    <StatCard label="Требуют внимания" :value="stats.urgent" hint="Высокий и критичный" />
    <StatCard label="Решено" :value="stats.resolved" hint="Решённые и закрытые" />
  </div>
</template>
