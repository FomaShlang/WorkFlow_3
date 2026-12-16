import { requests } from '../../utils/data'
export default defineEventHandler((event) => {
  const request = requests.find(r => r.id === getRouterParam(event, 'id'))
  if (!request) throw createError({ statusCode: 404, statusMessage: 'Request not found' })
  return request
})
