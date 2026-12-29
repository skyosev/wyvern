import type { Router } from 'laravel'
import { showVersion } from '#app/handlers/version.ts'

export function api(route: Router): void {
  route.get('/version', showVersion)
}
