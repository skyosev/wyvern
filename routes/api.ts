import type { Router } from 'wyvern-framework'
import { showVersion } from '#app/handlers/version.ts'

export function api(route: Router): void {
  route.get('/version', showVersion)
}
