import { createTest } from 'wyvern-framework/testing'
import { app } from '../bootstrap/app.ts'

// In a test file, put no top-level `await` after the first test. `npm test` ends a file as soon as the tests that are
// registered so far have ended. It then skips the tests after the `await`, and the run still passes.
export const test = createTest(app)
