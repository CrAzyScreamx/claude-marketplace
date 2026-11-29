# Testing — map, extend, validate

Read this before writing or changing any test. Goal: the minimum set of tests the code needs to work correctly, with no duplicates and no filler.

## 1. Map existing tests first
- Before writing anything, list the test files (Glob, pattern below) and Grep them for the unit you're changing: function, route, widget, class, or module name.
- Build the map: unit → test file → scenarios already asserted. Read the matching tests; don't guess from file names.
- Note the setup already in place (fixtures, factories, helpers, DB/transaction harness). Reuse it and don't build a parallel one.

## 2. Extend before create
- **Extend** when a test already exercises the same unit and the new behavior fits its setup: add a case row (parametrize / `each`), an assertion, or a sibling test in the same group/file.
- **Create** only when no test covers the unit, or when the behavior needs setup that would distort the existing test. Put it in the unit's existing test file. Add a new file only when the unit has none, and follow the colocation rule below.
- Never re-assert a scenario that is already covered. If the change alters existing behavior, update the existing test; don't add a second one beside it.

## 3. Validity gate: every new or extended test must earn its place
Keep a test only if **all** of these hold:
- **Needed:** it guards behavior the code needs in order to work: a branch, an edge or error case, a parser, a money/security path, a fixed bug (regression), or a contract other code consumes.
- **Fails when broken:** prove it. Briefly break the code under test (invert the condition, return a wrong value) or the assertion, run that single test, see it fail, then restore. A test that still passes guards nothing.
- **Not redundant:** nothing else already catches the same failure, whether another test, the type checker, schema validation, or the framework itself.

Drop on sight: tests of trivial one-liners/getters/constants, tests of library or framework behavior, mocks that assert on mocks, tests coupled to private internals, blanket snapshots. A test that fails the gate gets deleted. Never keep one "for coverage".

## 4. Hand-off
In the hand-off, list each test touched as **extended** or **new**, with a one-line reason it passed the gate. List any candidates dropped by the gate.

## React (Vitest + React Testing Library)
- Use the project's existing runner. If none exists, use Vitest + `@testing-library/react` + `@testing-library/user-event` (jsdom). Use Context7 for current setup.
- Map: Glob `src/**/*.test.{ts,tsx}`; Grep the component or hook name.
- Extend: add a `test`/`it` in the component's existing `describe`, or a row to `test.each`.
- Test what the user sees and does: query by role/label/text and act with `userEvent`. Don't assert on state, props, or MUI internals. Hooks get their own test only when they hold logic a component test doesn't already exercise.
- Colocation: `UserCard.test.tsx` next to `UserCard.tsx`.
- Run one test (gate check): `pnpm vitest run src/path/X.test.tsx -t "test name"`
