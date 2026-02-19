/**
 * map-tokens.mjs
 *
 * Resolves the full Tier 1 → Tier 2 → Tier 3 token chain across the three
 * Figma export files and writes a single token-map.json for quick reference.
 *
 * Usage:
 *   node scripts/map-tokens.mjs
 *   pnpm tokens:map
 *
 * Input files (project root):
 *   Mode 1.tokens.json          — Tier 1: primitive color scales
 *   Light.tokens.json           — Tier 2: semantic tokens  (05-semantic)
 *   Component-Light.tokens.json — Tier 3: component tokens (06-component)
 *
 * Output:
 *   token-map.json — { summary, components, semantic, primitive }
 */

import { readFileSync, writeFileSync } from 'fs'
import { resolve, dirname } from 'path'
import { fileURLToPath } from 'url'

const __dirname = dirname(fileURLToPath(import.meta.url))
const ROOT = resolve(__dirname, '..')

// ── 1. Read source files ──────────────────────────────────────────────────────

const primitiveRaw = JSON.parse(readFileSync(resolve(__dirname, './sources/Mode 1.tokens.json'), 'utf8'))
const semanticRaw  = JSON.parse(readFileSync(resolve(__dirname, './sources/Light.tokens.json'), 'utf8'))
const componentRaw = JSON.parse(readFileSync(resolve(__dirname, './sources/Component-Light.tokens.json'), 'utf8'))

// ── 2. Flatten nested token objects into path-keyed maps ──────────────────────
//
// Input shape:  { brand: { "brand-primary": { "500": { $type, $value, $extensions } } } }
// Output shape: { "brand/brand-primary/500": { type, hex, variableId, aliasPath, aliasSet } }

/**
 * @param {object} obj   Raw JSON object (or sub-object)
 * @param {string} prefix  Current path prefix
 * @returns {Record<string, TokenEntry>}
 */
function flatten(obj, prefix = '') {
  /** @type {Record<string, any>} */
  const result = {}

  for (const [key, value] of Object.entries(obj)) {
    if (key.startsWith('$')) continue          // skip file-level $extensions meta

    const path = prefix ? `${prefix}/${key}` : key

    if (value && typeof value === 'object' && '$type' in value) {
      // Leaf token node
      const ext = value.$extensions ?? {}
      const alias = ext['com.figma.aliasData'] ?? null

      result[path] = {
        type:       value.$type,
        hex:        value.$value?.hex ?? null,
        variableId: ext['com.figma.variableId'] ?? null,
        aliasPath:  alias?.targetVariableName ?? null,
        aliasSet:   alias?.targetVariableSetName ?? null,
      }
    } else if (value && typeof value === 'object') {
      // Branch — recurse
      Object.assign(result, flatten(value, path))
    }
  }

  return result
}

const primitiveFlat = flatten(primitiveRaw)
const semanticFlat  = flatten(semanticRaw)
const componentFlat = flatten(componentRaw)

// ── 3. Chain resolver ─────────────────────────────────────────────────────────
//
// For a given component token path, follow the alias chain:
//
//   Component (06) → Semantic (05) → Primitive (04)   [normal case]
//   Component (06) → Primitive (04)                   [tag tokens skip semantic]
//   Component (06) → (no alias)                       [standalone value]

/**
 * Resolves the full alias chain for one component token path.
 *
 * @param {string} compPath
 * @returns {{ hex: string, semantic?: object, primitive?: object } | null}
 */
function resolveChain(compPath) {
  const comp = componentFlat[compPath]
  if (!comp || comp.type !== 'color') return null

  const entry = { hex: comp.hex }

  if (!comp.aliasPath) {
    // No alias defined — value is self-contained
    return entry
  }

  if (comp.aliasSet === '05-semantic') {
    // Component → Semantic → (maybe Primitive)
    const sem = semanticFlat[comp.aliasPath]

    entry.semantic = {
      path: comp.aliasPath,
      hex:  sem?.hex ?? comp.hex,
    }

    if (sem?.aliasPath) {
      const prim = primitiveFlat[sem.aliasPath]
      entry.semantic.primitive = {
        path: sem.aliasPath,
        hex:  prim?.hex ?? sem.hex,
      }
    }
  } else if (comp.aliasSet === '04-primative') {
    // Component → Primitive directly (no semantic tier)
    const prim = primitiveFlat[comp.aliasPath]
    entry.primitive = {
      path: comp.aliasPath,
      hex:  prim?.hex ?? comp.hex,
    }
  }

  return entry
}

// ── 4. Rebuild nested component structure with chains injected ────────────────
//
// Preserves the original nesting so the output mirrors the Figma file hierarchy.

/**
 * @param {object} obj     Raw sub-object from componentRaw
 * @param {string} prefix  Current path prefix
 */
function buildComponentTree(obj, prefix = '') {
  /** @type {Record<string, any>} */
  const result = {}

  for (const [key, value] of Object.entries(obj)) {
    if (key.startsWith('$')) continue

    const path = prefix ? `${prefix}/${key}` : key

    if (value && typeof value === 'object' && '$type' in value) {
      if (value.$type === 'color') {
        result[key] = resolveChain(path)
      }
      // Non-color tokens (e.g. $type: number for sizes) — include as-is
      else if (value.$type === 'number') {
        result[key] = { value: value.$value }
      }
    } else if (value && typeof value === 'object') {
      const nested = buildComponentTree(value, path)
      if (Object.keys(nested).length > 0) result[key] = nested
    }
  }

  return result
}

// ── 5. Semantic summary: each token + its primitive reference ─────────────────

function buildSemanticSummary() {
  /** @type {Record<string, any>} */
  const result = {}

  for (const [path, entry] of Object.entries(semanticFlat)) {
    if (entry.type !== 'color') continue

    result[path] = {
      hex: entry.hex,
      ...(entry.aliasPath
        ? {
            primitive: {
              path: entry.aliasPath,
              hex:  primitiveFlat[entry.aliasPath]?.hex ?? entry.hex,
            },
          }
        : {}),
    }
  }

  return result
}

// ── 6. Primitive summary: flat path → hex ────────────────────────────────────

function buildPrimitiveSummary() {
  /** @type {Record<string, string>} */
  const result = {}
  for (const [path, entry] of Object.entries(primitiveFlat)) {
    if (entry.type === 'color') result[path] = entry.hex
  }
  return result
}

// ── 7. Assemble and write ─────────────────────────────────────────────────────

const componentColors = Object.values(componentFlat).filter(e => e.type === 'color')
const semanticColors  = Object.values(semanticFlat).filter(e => e.type === 'color')
const primitiveColors = Object.values(primitiveFlat).filter(e => e.type === 'color')

const output = {
  summary: {
    description: [
      'Tier 1 (primitive) → Mode 1.tokens.json',
      'Tier 2 (semantic)  → Light.tokens.json',
      'Tier 3 (component) → Component-Light.tokens.json',
    ],
    primitiveCount: primitiveColors.length,
    semanticCount:  semanticColors.length,
    componentCount: componentColors.length,
  },

  /**
   * Tier 3 component tokens, nested by component/variant/slot.
   * Each color slot shows: hex, semantic chain, and primitive chain.
   *
   * Example:
   *   components.button.solid["defaut-background"] = {
   *     hex: "#945DFF",
   *     semantic: { path: "background/brand/primary-medium", hex: "...",
   *       primitive: { path: "brand/brand-primary/500", hex: "..." } }
   *   }
   */
  components: buildComponentTree(componentRaw),

  /**
   * Tier 2 semantic tokens — flat path → { hex, primitive? }.
   * Each entry shows which primitive it resolves to.
   */
  semantic: buildSemanticSummary(),

  /**
   * Tier 1 primitive tokens — flat path → hex string.
   * These are the raw scale values (brand-primary/500 etc.).
   */
  primitive: buildPrimitiveSummary(),
}

const outPath = resolve(ROOT, 'token-map.json')
writeFileSync(outPath, JSON.stringify(output, null, 2))

console.log('✓ token-map.json written')
console.log(`  primitive : ${primitiveColors.length} tokens`)
console.log(`  semantic  : ${semanticColors.length} tokens`)
console.log(`  component : ${componentColors.length} tokens`)
