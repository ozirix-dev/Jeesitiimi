---
id: type-narrowing
lang: en
title: Type narrowing
summary: Type narrowing means a condition limits the possible types so the compiler knows a more precise type.
status: published
level: advanced
topics:
  - programming
synonyms:
  - type narrowing
  - type guard
  - discriminated union
related:
  - boundary-value
  - validation
sources:
  - title: TypeScript – Narrowing
    url: https://www.typescriptlang.org/docs/handbook/2/narrowing.html
  - title: TypeScript – Everyday Types
    url: https://www.typescriptlang.org/docs/handbook/2/everyday-types.html
reviewedAt: 2027-01-01
---

## Short definition

Type narrowing means a condition in the program limits a variable's possible type.
After narrowing, the compiler allows only operations valid for that type.

## In plain language

If a box may hold a book or a bottle, you cannot pour water from it before knowing
it is a bottle. Narrowing is the check that tells you which one it is.

## In more detail

The most common narrowing constructs:

| Construct | Narrows |
| --- | --- |
| `typeof x === "string"` | Primitive type |
| `x === null` | Removes the empty value |
| `"name" in x` | Property existence |
| `Array.isArray(x)` | Array |
| A user-defined `is` type | A custom condition |
| Exhaustiveness check | All cases handled |

Narrowing is not the same as a runtime check. The compiler erases types, so
narrowing must rest on a real condition. If the condition is wrong, the compiler
still trusts it.

A discriminated union is a strong pattern: every alternative carries its own
literal field that the narrowing uses.

## A practical example

```ts
type Result =
  | { kind: "ok"; value: number }
  | { kind: "error"; message: string };

function show(result: Result) {
  if (result.kind === "ok") return result.value.toFixed(2);
  return result.message;
}
```

Comparing `kind` narrows the type, so `value` and `message` are available only in
the correct branch.

## Common misconceptions

- **"Narrowing is optional."** Without it the compiler prevents type-safe
  handling.
- **"Narrowing replaces validation."** It does not. External input must be
  validated at runtime.
- **"Every condition narrows."** Only constructs the compiler recognises.

## Related concepts

Type narrowing connects to boundary values and validation.

## Sources

- TypeScript's narrowing guide describes the constructs and examples.
- TypeScript's everyday types guide describes unions and literal types.
