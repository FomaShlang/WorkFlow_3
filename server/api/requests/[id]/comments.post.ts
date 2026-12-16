import { z } from 'zod'
import { requests } from '../../../utils/data'
export default defineEventHandler(async event=>{
 const input=z.object({text:z.string().trim().min(1).max(5000)}).strict().safeParse(await readBody(event)); if(!input.success) throw createError({statusCode:400,statusMessage:'Invalid comment'})
 const request=requests.find(r=>r.id===getRouterParam(event,'id')); if(!request) throw createError({statusCode:404,statusMessage:'Not found'})
 request.comments.push({id:String(Date.now()),author:'Анна Смирнова',role:'Руководитель поддержки',at:new Date().toISOString(),text:input.data.text}); return request
})
