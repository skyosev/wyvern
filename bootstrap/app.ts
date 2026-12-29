import { createApp } from 'laravel'
import { config } from '../config/app.ts'
import { api } from '../routes/api.ts'
import { web } from '../routes/web.ts'

export const app = createApp({
  config,
  routes: { web, api },
})
