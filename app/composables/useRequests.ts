import type { LoadState, Priority, RequestComment, Scenario, Status, SupportRequest } from '~/types'

export function useRequests() {
  const items = useState<SupportRequest[]>('requests:items', () => [])
  const state = useState<LoadState>('requests:state', () => 'idle')
  const scenario = useState<Scenario>('requests:scenario', () => 'ok')

  /** Имитация запроса к backend: задержка + сценарии ok / empty / error */
  async function load() {
    state.value = 'loading'
    await new Promise(resolve => setTimeout(resolve, 700))
    if (scenario.value === 'error') {
      state.value = 'error'
      return
    }
    items.value = scenario.value === 'empty' ? [] : structuredClone(mockRequests)
    state.value = 'success'
  }

  function ensureLoaded() {
    if (state.value === 'idle') load()
  }

  function setScenario(value: Scenario) {
    scenario.value = value
    load()
  }

  function byId(id: string) {
    return items.value.find(r => r.id === id)
  }

  async function create(data: { title: string; description: string; priority: Priority }) {
    const request = await $fetch<SupportRequest>('/api/requests', { method: 'POST', body: data })
    items.value = [request, ...items.value]
    state.value = 'success'
    return request
  }

  function addComment(id: string, text: string) {
    const r = byId(id)
    if (!r) return
    const comment: RequestComment = {
      id: `c-${Date.now()}`, author: currentUser.name, role: currentUser.role,
      at: new Date().toISOString().slice(0, 19), text
    }
    r.comments.push(comment)
  }

  function setStatus(id: string, status: Status) {
    const r = byId(id)
    if (!r || r.status === status) return
    r.status = status
    r.updatedAt = new Date().toISOString().slice(0, 19)
    r.timeline.push({ id: `s-${Date.now()}`, at: r.updatedAt, title: `Статус изменён: ${statusLabels[status]}`, author: currentUser.name })
  }

  const stats = computed(() => ({
    total: items.value.length,
    inProgress: items.value.filter(r => r.status === 'in_progress').length,
    urgent: items.value.filter(r => r.priority === 'critical' || r.priority === 'high').length,
    resolved: items.value.filter(r => r.status === 'resolved' || r.status === 'closed').length
  }))

  return { items, state, scenario, stats, load, ensureLoaded, setScenario, byId, create, addComment, setStatus }
}
