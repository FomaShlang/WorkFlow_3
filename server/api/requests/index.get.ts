import { requests } from '../../utils/data'

export default defineEventHandler((event) => {
  const q = getQuery(event)
  const value = (key: string) => typeof q[key] === 'string' ? q[key].trim() : ''
  const search = value('search').toLocaleLowerCase('ru')
  const status = value('status'), priority = value('priority')
  const sort = value('sort')
  const page = Math.max(1, Math.min(10000, Number.parseInt(value('page'), 10) || 1))
  const pageSize = Math.max(1, Math.min(100, Number.parseInt(value('pageSize'), 10) || 8))
  const items = requests.filter(r => (!status || r.status === status) && (!priority || r.priority === priority) && (!search || [r.title, r.number, r.client, r.assignee, r.description].some(v => v?.toLocaleLowerCase('ru').includes(search))))
  items.sort((a, b) => sort === 'oldest' ? a.createdAt.localeCompare(b.createdAt) : sort === 'title' ? a.title.localeCompare(b.title, 'ru') : b.updatedAt.localeCompare(a.updatedAt))
  return { items: items.slice((page - 1) * pageSize, page * pageSize), total: items.length, page, pageSize }
})
