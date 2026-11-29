# Security Policy

## Supported Versions

This project tracks the latest commit on the default branch. Security fixes are applied to the current codebase.

## Reporting a Vulnerability

If you discover a security vulnerability, please report it responsibly:

1. **Do not** open a public GitHub issue
2. Email the maintainers with details of the vulnerability
3. Include steps to reproduce, impact assessment, and suggested remediation if possible

We will acknowledge receipt within 48 hours and provide a timeline for fixes.

## Security Measures

### Headers & Middleware
- Content Security Policy (CSP) with nonce-based script loading via `src/middleware.ts`
- `X-Frame-Options: DENY`
- `X-Content-Type-Options: nosniff`
- `Referrer-Policy: strict-origin-when-cross-origin`
- `Strict-Transport-Security: max-age=31536000; includeSubDomains`
- `unsafe-eval` is only enabled in development for React debugging

### Dependency Security
- **braces (CVE-2026-93687 / GHSA-vfj7-8cjw-p6xm)**: Vendored and patched at `patches/braces@3.0.4`. The fix enforces a maximum brace nesting depth of 100 in the parser with defense-in-depth guards in the AST walkers, preventing uncontrolled recursion/stack overflow. The package is installed via npm workspaces.
- npm overrides used for transitive dependencies where needed (`js-yaml`, `argparse`)
- Run `npm audit` regularly; current status: **0 vulnerabilities**

### Best Practices
- TypeScript strict mode enabled
- No secrets committed to the repository
- Environment variables use `.env.local` (gitignored)
- Dependencies updated regularly

## Recent Security Fixes

- **2026-10-21**: Patched `braces` to prevent stack-exhaustion DoS via deeply nested brace patterns (CVE-2026-93687)
- **2026-10-21**: Hardened CSP in `src/middleware.ts` with nonce-based loading and dev-only `unsafe-eval`
