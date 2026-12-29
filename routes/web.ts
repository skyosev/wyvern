import type { Router } from 'wyvern-framework'
import { home } from '#app/handlers/home.ts'

export function web(route: Router): void {
  route.get('/', home)
}
