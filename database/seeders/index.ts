import { User } from '#app/models/user.ts'

export async function seedDatabase(): Promise<void> {
  if (await User.query().exists()) return
  await User.create({ name: 'Test User', email: 'test@example.com' })
}
