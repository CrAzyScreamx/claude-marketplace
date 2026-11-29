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

## Containerization
Here the "tests" are the image verification checks (build, non-root `id`, healthcheck, smoke run) and any existing container test setup (e.g. `container-structure-test` configs, CI smoke steps).
- Map: Grep the repo for existing image checks (CI steps running `docker run`, structure-test YAML) before adding one.
- Extend: add an assertion to the existing check setup. Don't create a second smoke harness.
- Validity: a check stays only if it catches a real image defect (root user, missing artifact, broken entrypoint, failing healthcheck) that `hadolint` and the build don't already catch. Gate check: confirm it fails against a deliberately broken image.
