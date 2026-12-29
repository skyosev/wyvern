import { createTest } from 'laravel/testing'
import { app } from '../bootstrap/app.ts'

export const test = createTest(app)
