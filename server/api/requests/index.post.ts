import { requests } from '../../utils/data'
import type { Priority, SupportRequest } from '../../../app/types'
export default defineEventHandler(async (event) => {
  const body = await readBody<{ title?: string; description?: string; priority?: Priority }>(event)
  if (typeof body?.title !== 'string' || body.title.trim().length < 5 || !['low', 'medium', 'high', 'critical'].includes(body.priority ?? '')) throw createError({ statusCode: 400, statusMessage: 'Invalid request' })
  const n = Math.max(0, ...requests.map(r => Number(r.id) || 0)) + 1
  const now = new Date().toISOString()
  const request: SupportRequest = { id: String(n), number: `#${1000 + n}`, title: body.title.trim(), description: body.description?.trim() || 'Описание не указано.', client: 'Анна Смирнова', assignee: 'Не назначен', status: 'new', priority: body.priority!, createdAt: now, updatedAt: now, timeline: [{ id: `new-${n}`, at: now, title: 'Заявка создана', author: 'Анна Смирнова' }], comments: [] }
  requests.unshift({ ...request, version: 1 })
  return { ...request, version: 1 }
})
