import type { Migration } from 'wyvern-framework'
import { createUsersTable } from './2026_12_29_000001_create_users_table.ts'
import { createPostsTable } from './2026_12_29_000002_create_posts_table.ts'

export const migrations: Migration[] = [
  { name: '2026_12_29_000001_create_users_table', run: createUsersTable },
  { name: '2026_12_29_000002_create_posts_table', run: createPostsTable },
]
