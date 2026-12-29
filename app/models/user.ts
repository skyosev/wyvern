import { id, model, string, timestamp } from 'wyvern-framework'
import { Post } from '#app/models/post.ts'

export class User extends model('users', {
  id: id(),
  name: string(),
  email: string(),
  password: string().nullable().hidden(),
  createdAt: timestamp().default(),
  updatedAt: timestamp().default(),
}) {
  get posts() {
    return this.hasMany(Post, 'userId')
  }
}
