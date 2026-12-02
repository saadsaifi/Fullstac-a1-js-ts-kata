# A1.1 — JavaScript & TypeScript for PHP Developers

Kata covering four core JS/TS concepts, with PHP analogies throughout the code comments.

## Topics

| # | Topic | PHP analogy |
|---|---|---|
| 01 | Modules (import/export) | `namespace`, `use`, `require` |
| 02 | Async / Await | Blocking `file_get_contents()` → non-blocking `Promise` |
| 03 | Types | Scalar type hints, union types (`int\|string`), `readonly` |
| 04 | Interfaces | `interface`, `implements`, `extends` |

## Setup

```bash
npm install
```

## Run

```bash
# Run all four katas
npm run run:all

# Or run individually
npm run run:modules
npm run run:async
npm run run:types
npm run run:interfaces
```

## Key differences from PHP

- **Types are inline** — `const name: string` vs PHP `string $name`
- **Async is non-blocking** — JS event loop vs PHP's always-blocking I/O
- **Interfaces shape objects too** — not just classes like PHP
- **Union types everywhere** — `string | number | null` vs PHP `string|int|null`
- **`undefined` vs `null`** — JS has both; PHP only has `null`
