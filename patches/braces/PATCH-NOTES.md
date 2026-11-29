# braces 3.0.4 (local patch)

This is a vendored copy of upstream `braces@3.0.3` with a targeted security
patch applied. It is wired into the project through the npm `overrides` block
in the root `package.json`:

```json
"overrides": {
  "braces": "file:./patches/braces"
}
```

## Why this exists

`braces@<= 3.0.3` is affected by **CVE-2026-93687** /
[`GHSA-vfj7-8cjw-p6xm`](https://github.com/advisories/GHSA-vfj7-8cjw-p6xm)
(CWE-674, uncontrolled recursion; CVSS 7.5).

`braces` bounds input **character** length (`MAX_LENGTH = 10000`) but never
**nesting depth**. Each nested `{` produces a `brace` node containing another
`brace` node, and the output walkers recurse once per nesting level:

```js
// lib/compile.js
if (node.nodes) {
  for (const child of node.nodes) {
    output += walk(child, node);   // one stack frame per nesting level
  }
}
```

A short, deeply nested pattern that stays under the 10,000-character cap
exhausts the call stack and throws `RangeError: Maximum call stack size
exceeded`. Uncaught, that terminates the Node process.

Upstream status: [micromatch/braces#70](https://github.com/micromatch/braces/issues/70)
is open with no fix released; `3.0.3` is still the latest published version.
The recommended remedy in that issue is to enforce a maximum brace nesting
depth in `parse()`, "analogous to the existing character cap", which "bounds
every downstream walker at the source".

## The patch

Only the depth bound was added; the rest of the 3.0.3 source is unmodified.

| File | Change |
| --- | --- |
| `lib/constants.js` | Added `MAX_DEPTH: 100`. |
| `lib/parse.js` | Enforces the depth cap while parsing. The parse stack tracks both brace and paren nesting, so `stack.length - 1` is the true AST nesting depth. Throws `SyntaxError`, matching the existing `MAX_LENGTH` behaviour. Adds an `options.maxDepth` override (values above `MAX_DEPTH` are clamped down, mirroring `options.maxLength`). |
| `lib/compile.js` | Defence in depth: the recursive walker tracks its own depth and throws a controlled `RangeError` instead of overflowing the stack. |
| `lib/expand.js` | Defence in depth: same guard on the recursive walker. |
| `lib/stringify.js` | Defence in depth: same guard on the recursive walker. |

The `compile`/`expand`/`stringify` guards never fire in practice because
`parse()` already caps the depth at 100; they exist so that an AST built by
any other route still fails with a controlled error rather than a stack
overflow.

### Known upstream artifact (left unchanged)

`lib/compile.js` contains a stray `console.log('node.isClose', ...)` that
upstream shipped in 3.0.3. It is retained verbatim so the diff against
upstream stays limited to the security fix. It only runs for unbalanced
brace patterns.

## Behavioural impact

- Patterns nested more than 100 levels deep now throw `SyntaxError` instead of
  crashing the process. Real glob patterns nest one to three levels, so this
  does not affect normal usage.
- `options.maxDepth` may be used to lower the limit further. It cannot be
  raised above 100.
- All other behaviour is identical to `braces@3.0.3`.

## Verification

```sh
npm ls braces
npm audit
npm run build
npm run lint
npm test
```
