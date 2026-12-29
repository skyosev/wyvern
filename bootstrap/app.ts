import { createApp } from 'wyvern-framework'
import { config } from '../config/app.ts'
import { migrations } from '../database/migrations/index.ts'
import { seedDatabase } from '../database/seeders/index.ts'
import { api } from '../routes/api.ts'
import { web } from '../routes/web.ts'

export const app = createApp({
  config,
  routes: { web, api },
  migrations,
  seed: seedDatabase,
})
