import { factory } from 'wyvern-framework'
import { User } from '#app/models/user.ts'

export const UserFactory = factory(User, (n) => ({ name: `User ${n}`, email: `user${n}@example.com` }))
