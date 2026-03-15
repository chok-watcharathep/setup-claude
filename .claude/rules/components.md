---
paths:
  - "src/components/**"
  - "src/features/**"
---

# Component & Feature Rules

## Component Structure

```
ComponentName/
├── ComponentName.tsx
├── ComponentName.style.ts
└── index.ts
```

## Props Order

1. `key`, `ref`
2. `id`, `className`
3. `sx`
4. Data props (`value`, `checked`, `selected`)
5. Config props (`variant`, `size`, `color`, `disabled`)
6. Content props (`children`, `label`, `placeholder`)
7. Event handlers (`onClick`, `onChange`) — **last**

## Feature Module Pattern

```
features/{feature}/
├── components/   # Feature UI
├── hooks/        # React Query hooks
├── interfaces/   # TS interfaces/types only — no runtime values
├── services/     # Axios calls
├── enums/        # enum declarations only
├── constants/    # export const runtime values only
└── utils/
```

**Strict separation:** `interfaces/` = types only · `enums/` = enums only · `constants/` = runtime values only. Never mix.

## Naming Conventions

No prefixes like `Employer` or `Payload`. Pattern: `{Operation}{Entity}`

| Type | Pattern | Example |
|------|---------|---------|
| Hook | `use{Operation}{Entity}` | `useGetProductList` |
| Service | `{operation}{Entity}` | `getProductList` |
| Interface | `{Entity}` | `NavItem` |
| Request/Response | `{Op}{Entity}Request/Response` | `GetProductListRequest` |
| Enum type | `{Entity}QueryKey` | `ProductQueryKey` |
| Enum member | `{OPERATION}_{ENTITY}` | `GET_PRODUCT_LIST` |
| Runtime const | camelCase | `navItems` |
