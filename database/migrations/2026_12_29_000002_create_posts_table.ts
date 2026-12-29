import { schema } from 'wyvern-framework'

export async function createPostsTable(): Promise<void> {
  await schema.create('posts', (table) => {
    table.id()
    table.bigint('user_id').references('users', { onDelete: 'cascade' }).index()
    table.string('title').unique()
    table.text('body')
    table.integer('votes').default(0)
    table.timestamp('published_at').nullable()
    table.timestamps()
  })
}
