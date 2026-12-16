import { z } from 'zod'
import { requests, users } from '../../utils/data'
const schema=z.object({status:z.enum(['new','in_progress','waiting','resolved','closed']).optional(),priority:z.enum(['low','medium','high','critical']).optional(),assigneeId:z.string().nullable().optional(),version:z.number().int().positive()}).strict()
export default defineEventHandler(async event=>{
 const input=schema.safeParse(await readBody(event)); if(!input.success) throw createError({statusCode:400,statusMessage:'Invalid input'})
 const request=requests.find(r=>r.id===getRouterParam(event,'id')); if(!request) throw createError({statusCode:404,statusMessage:'Not found'})
 const item=request as typeof request & {version?:number}; item.version ??= 1
 if(item.version!==input.data.version) throw createError({statusCode:409,statusMessage:'Conflict'})
 if(input.data.assigneeId) { const user=users.find(u=>u.id===input.data.assigneeId); if(!user) throw createError({statusCode:409,statusMessage:'Assignee unavailable'}); item.assignee=user.name } else if(input.data.assigneeId===null) item.assignee='Не назначен'
 if(input.data.status) item.status=input.data.status
 if(input.data.priority) item.priority=input.data.priority
 item.version++; item.updatedAt=new Date().toISOString(); return item
})
