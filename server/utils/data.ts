import { mockRequests } from '../../app/utils/mock'

export const requests = mockRequests.map(r => ({ ...r, version: 1 }))
export const users = [...new Set(requests.map(r => r.assignee))].map((name, i) => ({ id: String(i + 1), name }))
export const customers = [...new Set(requests.map(r => r.client))].map((name, i) => ({ id: String(i + 1), name }))
export const categories = [{ id: '1', name: 'Общие вопросы' }]
