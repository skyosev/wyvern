import { id, integer, model, string, timestamp } from 'wyvern-framework'
import { User } from '#app/models/user.ts'

export class Post extends model('posts', {
  id: id(),
  userId: integer(),
  title: string(),
  body: string(),
  votes: integer().default(),
  publishedAt: timestamp().nullable(),
  createdAt: timestamp().default(),
  updatedAt: timestamp().default(),
}) {
  get user() {
    return this.belongsTo(User, 'userId')
  }
}
