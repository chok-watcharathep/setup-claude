---
paths:
  - "**/*.style.ts"
---

# Styling Rules

## Style File Pattern

- All styles go in `.style.ts` files using `useTheme()`, returning `SxProps`
- Inline `style={{ }}` is **forbidden**

## Token Priority

Use component → semantic → primitive (in that order).

```ts
const useStyles = () => {
  const { palette } = useTheme()
  return {
    // ✅ Component token (most specific, preferred)
    btn: { backgroundColor: palette.tokens.components.button.solid.defaultBackground } satisfies SxProps<Theme>,

    // ✅ Semantic token (general purpose)
    root: { color: palette.tokens.text.base.primary } satisfies SxProps<Theme>,

    // ✅ Primitive fallback (when no component/semantic token exists)
    // TODO: Confirm with designer — no matching token for this specific hover state
    hover: { backgroundColor: palette.gray[300] } satisfies SxProps<Theme>,
  }
}
```

Only use primitive tokens (`palette.{primary|secondary|tertiary|error|warning|info|success|accent.*|gray}[50-900]`) when design has no matching semantic or component token. Add a `// TODO:` comment to verify with the design team.

Always access tokens via `useTheme()` — never import from `src/theme/` directly in client code.

## Spacing & Border Radius

Never use string `'px'` values for `gap`, `padding`, `margin`, or `borderRadius`. Use spacing multiplier numbers:

```ts
gap: 0.5          // ✅  theme.spacing(0.5) = 4px
padding: 1.5      // ✅  theme.spacing(1.5) = 12px
borderRadius: 1   // ✅  theme.spacing(1)   = 8px
borderRadius: '100px' // ✅  pill — >100px exception
gap: '8px'        // ❌
borderRadius: '8px'   // ❌
```

Exception: `borderRadius: '100px'` for pill shapes (>100px kept as strings).
