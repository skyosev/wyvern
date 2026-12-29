import { schema } from 'laravel'

export async function createUsersTable(): Promise<void> {
  await schema.create('users', (table) => {
    table.id()
    table.string('name')
    table.string('email').unique()
    table.string('password').nullable()
    table.timestamps()
  })
}
