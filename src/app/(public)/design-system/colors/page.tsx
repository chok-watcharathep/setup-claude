'use client'

import { useTheme } from '@mui/material/styles'
import Box from '@mui/material/Box'
import Divider from '@mui/material/Divider'
import Typography from '@mui/material/Typography'

// ─── Types ────────────────────────────────────────────────────────────────────

type Scale = {
  50: string; 100: string; 200: string; 300: string; 400: string
  500: string; 600: string; 700: string; 800: string; 900: string
}

const SHADES = [50, 100, 200, 300, 400, 500, 600, 700, 800, 900] as const

const ACCENT_KEYS = [
  'red', 'orange', 'yellow', 'lime', 'green',
  'teal', 'sky', 'blue', 'indigo', 'violet', 'purple', 'pink',
] as const

// ─── Color utility ────────────────────────────────────────────────────────────

function contrastText(hex: string): string {
  const h = hex.replace('#', '')
  if (h.length !== 6) return '#19181b'
  const r = parseInt(h.slice(0, 2), 16)
  const g = parseInt(h.slice(2, 4), 16)
  const b = parseInt(h.slice(4, 6), 16)
  return (r * 299 + g * 587 + b * 114) / 1000 < 140 ? '#ffffff' : '#19181b'
}

// ─── Sub-components ───────────────────────────────────────────────────────────

function Section({
  badge,
  title,
  description,
  children,
}: {
  badge?: string
  title: string
  description?: string
  children: React.ReactNode
}) {
  return (
    <Box component="section" sx={{ mb: 8 }}>
      <Box sx={{ display: 'flex', alignItems: 'baseline', gap: 1.5, mb: description ? 0.5 : 2 }}>
        {badge && (
          <Typography
            component="span"
            sx={{
              px: 1,
              py: 0.25,
              bgcolor: 'primary.50',
              color: 'primary.700',
              borderRadius: 1,
              fontSize: 10,
              fontWeight: 700,
              fontFamily: 'monospace',
              letterSpacing: 0.5,
              flexShrink: 0,
            }}
          >
            {badge}
          </Typography>
        )}
        <Typography variant="h2">{title}</Typography>
      </Box>
      {description && (
        <Typography variant="body2" sx={{ mb: 2, color: 'text.secondary' }}>
          {description}
        </Typography>
      )}
      <Divider sx={{ mb: 3 }} />
      {children}
    </Box>
  )
}

function Swatch({ hex, shade }: { hex: string; shade: number }) {
  const text = contrastText(hex)
  return (
    <Box
      sx={{
        width: 68,
        height: 60,
        bgcolor: hex,
        borderRadius: 1,
        border: '1px solid',
        borderColor: 'divider',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
      }}
    >
      <Typography sx={{ color: text, fontSize: 11, fontWeight: 700, lineHeight: 1.3 }}>
        {shade}
      </Typography>
      <Typography sx={{ color: text, fontSize: 9, opacity: 0.65, lineHeight: 1.3 }}>
        {hex.toUpperCase()}
      </Typography>
    </Box>
  )
}

function MiniSwatch({ hex }: { hex: string }) {
  return (
    <Box
      sx={{
        width: 20,
        height: 20,
        bgcolor: hex,
        borderRadius: 0.5,
        border: '1px solid',
        borderColor: 'divider',
        flexShrink: 0,
      }}
    />
  )
}

function ScaleRow({ label, scale }: { label: string; scale: Scale }) {
  return (
    <Box sx={{ mb: 2.5 }}>
      <Typography variant="captionSemiBold" sx={{ mb: 1, display: 'block', color: 'text.secondary' }}>
        {label}
      </Typography>
      <Box sx={{ display: 'flex', gap: 0.5, flexWrap: 'wrap' }}>
        {SHADES.map((s) => (
          <Swatch key={s} hex={scale[s]} shade={s} />
        ))}
      </Box>
    </Box>
  )
}

function TokenRow({ path, hex, source }: { path: string; hex: string; source: string }) {
  return (
    <Box
      sx={{
        display: 'grid',
        gridTemplateColumns: '20px 1fr 90px 1fr',
        alignItems: 'center',
        gap: 1.5,
        py: 0.875,
        borderBottom: '1px solid',
        borderColor: 'divider',
      }}
    >
      <MiniSwatch hex={hex} />
      <Typography sx={{ fontFamily: 'monospace', fontSize: 12, fontWeight: 600, color: 'text.primary' }}>
        tokens.{path}
      </Typography>
      <Typography sx={{ fontFamily: 'monospace', fontSize: 11, color: 'text.secondary' }}>
        {hex.toUpperCase()}
      </Typography>
      <Typography sx={{ fontSize: 11, color: 'text.disabled', fontFamily: 'monospace' }}>
        ← {source}
      </Typography>
    </Box>
  )
}

/** Visualises how a single color value flows through all 3 tiers */
function TokenChain({
  label,
  primitive,
  semantic,
  component,
  hex,
}: {
  label: string
  primitive: string
  semantic: string
  component: string
  hex: string
}) {
  const steps = [
    { tier: '1', sublabel: 'Primitive', value: primitive },
    { tier: '2', sublabel: 'Semantic', value: semantic },
    { tier: '3', sublabel: 'Component', value: component },
  ]

  return (
    <Box sx={{ mb: 3 }}>
      <Typography variant="captionSemiBold" sx={{ mb: 1, display: 'block', color: 'text.secondary' }}>
        {label}
      </Typography>
      <Box sx={{ display: 'flex', alignItems: 'stretch' }}>
        {steps.map((step, i) => (
          <Box key={step.tier} sx={{ display: 'flex', alignItems: 'stretch', flex: 1, minWidth: 0 }}>
            {i > 0 && (
              <Box
                sx={{
                  display: 'flex',
                  alignItems: 'center',
                  px: 0.75,
                  color: 'text.disabled',
                  bgcolor: 'grey.50',
                  borderTop: '1px solid',
                  borderBottom: '1px solid',
                  borderColor: 'divider',
                  flexShrink: 0,
                  fontSize: 16,
                }}
              >
                →
              </Box>
            )}
            <Box
              sx={{
                flex: 1,
                p: 1.5,
                bgcolor: 'background.paper',
                border: '1px solid',
                borderColor: 'divider',
                borderLeft: i > 0 ? 'none' : undefined,
                borderRadius: i === 0 ? '8px 0 0 8px' : i === 2 ? '0 8px 8px 0' : 0,
                minWidth: 0,
              }}
            >
              <Typography
                sx={{
                  fontSize: 9,
                  fontWeight: 700,
                  color: 'text.disabled',
                  display: 'block',
                  mb: 0.75,
                  letterSpacing: 0.5,
                }}
              >
                TIER {step.tier} · {step.sublabel.toUpperCase()}
              </Typography>
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.75, mb: 0.5 }}>
                <MiniSwatch hex={hex} />
                <Typography sx={{ fontFamily: 'monospace', fontSize: 11, color: 'text.secondary' }}>
                  {hex.toUpperCase()}
                </Typography>
              </Box>
              <Typography
                sx={{ fontFamily: 'monospace', fontSize: 11, color: 'text.primary', wordBreak: 'break-word' }}
              >
                {step.value}
              </Typography>
            </Box>
          </Box>
        ))}
      </Box>
    </Box>
  )
}

// ─── Page ─────────────────────────────────────────────────────────────────────

export default function ColorsPage() {
  const { palette } = useTheme()
  const { tokens } = palette

  return (
    <Box sx={{ p: 4, maxWidth: 1100 }}>
      <Typography variant="h1" sx={{ mb: 1 }}>
        Colors
      </Typography>
      <Typography variant="body1" sx={{ mb: 3, color: 'text.secondary' }}>
        The HI Design System uses a <strong>3-tier token architecture</strong>. Raw color values live as Tier&nbsp;1
        primitives, get aliased to Tier&nbsp;2 semantic tokens (expressing&nbsp;intent), then referenced by Tier&nbsp;3
        component tokens (expressing&nbsp;usage). You never use a raw hex directly in component code.
      </Typography>

      {/* ── 3-tier overview ─────────────────────────────────────────────────── */}
      <Box
        sx={{
          display: 'flex',
          mb: 7,
          border: '1px solid',
          borderColor: 'divider',
          borderRadius: 2,
          overflow: 'hidden',
        }}
      >
        {[
          {
            tier: '1',
            label: 'Primitive',
            bgColor: 'grey.50',
            badgeBg: 'grey.200',
            badgeColor: 'text.secondary',
            desc: 'Raw scale values. Only used inside src/theme/*.theme.ts files.',
            example: 'brandPrimaryScale[500]\n// → #945dff',
          },
          {
            tier: '2',
            label: 'Semantic',
            bgColor: 'primary.50',
            badgeBg: 'primary.100',
            badgeColor: 'primary.800',
            desc: 'Expresses intent — what the color means. Used in layout & typography .style.ts files.',
            example: 'tokens.background.brand\n  .primaryMedium\n// → #945dff',
          },
          {
            tier: '3',
            label: 'Component',
            bgColor: 'primary.100',
            badgeBg: 'primary.300',
            badgeColor: 'primary.900',
            desc: "Expresses usage — which part of a component. Used only in that component's .style.ts.",
            example: 'tokens.components.button\n  .solid.defaultBackground\n// → #945dff',
          },
        ].map((t, i) => (
          <Box
            key={t.tier}
            sx={{
              flex: 1,
              p: 2.5,
              bgcolor: t.bgColor,
              borderLeft: i > 0 ? '1px solid' : 'none',
              borderColor: 'divider',
            }}
          >
            <Box
              component="span"
              sx={{
                display: 'inline-block',
                px: 0.875,
                py: 0.25,
                mb: 1,
                bgcolor: t.badgeBg,
                color: t.badgeColor,
                borderRadius: 0.75,
                fontSize: 10,
                fontWeight: 700,
                fontFamily: 'monospace',
                letterSpacing: 0.5,
              }}
            >
              TIER {t.tier}
            </Box>
            <Typography variant="bodySemiBold" sx={{ display: 'block', mb: 0.5 }}>
              {t.label}
            </Typography>
            <Typography variant="body2" sx={{ mb: 1.5, color: 'text.secondary' }}>
              {t.desc}
            </Typography>
            <Box
              component="pre"
              sx={{
                m: 0,
                p: 1,
                bgcolor: 'background.paper',
                border: '1px solid',
                borderColor: 'divider',
                borderRadius: 1,
                fontSize: 11,
                fontFamily: 'monospace',
                color: 'text.primary',
                whiteSpace: 'pre-wrap',
              }}
            >
              {t.example}
            </Box>
          </Box>
        ))}
      </Box>

      {/* ── Tier 1: Primitive Scales ─────────────────────────────────────────── */}
      <Section
        badge="TIER 1"
        title="Primitive Color Scales"
        description="Raw hex values in 50–900 scales. Use only in src/theme/*.theme.ts — never in component or style code."
      >
        <ScaleRow
          label="Brand Primary (Purple) — brandPrimaryScale / palette.brandPrimary"
          scale={palette.brandPrimary}
        />
        <ScaleRow
          label="Brand Secondary (Cream) — brandSecondaryScale / palette.brandSecondary"
          scale={palette.brandSecondary}
        />
        <ScaleRow
          label="Brand Tertiary (Teal) — brandTertiaryScale / palette.brandTertiary"
          scale={palette.brandTertiary}
        />
        <ScaleRow
          label="Neutral Gray — grayScale / palette.gray"
          scale={palette.gray}
        />

        <Divider sx={{ my: 3 }} />

        <ScaleRow
          label="System Error (Red) — systemRedScale / palette.error"
          scale={palette.error as unknown as Scale}
        />
        <ScaleRow
          label="System Warning (Yellow) — systemYellowScale / palette.warning"
          scale={palette.warning as unknown as Scale}
        />
        <ScaleRow
          label="System Success (Green) — systemGreenScale / palette.success"
          scale={palette.success as unknown as Scale}
        />
        <ScaleRow
          label="System Info (Blue) — systemBlueScale / palette.info"
          scale={palette.info as unknown as Scale}
        />

        <Divider sx={{ my: 3 }} />

        <Typography variant="captionSemiBold" sx={{ mb: 1.5, display: 'block', color: 'text.secondary' }}>
          Accent Color Scales (500 shown) — palette.accent.{'{color}'}[500]
        </Typography>
        <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 1 }}>
          {ACCENT_KEYS.map((key) => {
            const hex = palette.accent[key][500]
            const text = contrastText(hex)
            return (
              <Box
                key={key}
                sx={{
                  px: 1.5,
                  py: 1,
                  bgcolor: hex,
                  borderRadius: 1.5,
                  border: '1px solid',
                  borderColor: 'divider',
                  display: 'flex',
                  flexDirection: 'column',
                  alignItems: 'center',
                  minWidth: 64,
                }}
              >
                <Typography sx={{ color: text, fontSize: 11, fontWeight: 700 }}>{key}</Typography>
                <Typography sx={{ color: text, fontSize: 9, opacity: 0.7 }}>{hex.toUpperCase()}</Typography>
              </Box>
            )
          })}
        </Box>
      </Section>

      {/* ── Tier 2: Semantic Tokens ──────────────────────────────────────────── */}
      <Section
        badge="TIER 2"
        title="Semantic Tokens"
        description="Primitives aliased to purpose-driven names. Access via useTheme() → palette.tokens.{category}.{...} in layout and typography .style.ts files."
      >
        <Typography variant="captionSemiBold" sx={{ mb: 0.5, display: 'block', mt: 0.5 }}>
          Text
        </Typography>
        <TokenRow path="text.base.primary"         hex={tokens.text.base.primary}         source="grayScale[900]" />
        <TokenRow path="text.base.secondary"       hex={tokens.text.base.secondary}       source="grayScale[500]" />
        <TokenRow path="text.base.tertiary"        hex={tokens.text.base.tertiary}        source="grayScale[400]" />
        <TokenRow path="text.base.white"           hex={tokens.text.base.white}           source="#ffffff" />
        <TokenRow path="text.brand.primaryDark"    hex={tokens.text.brand.primaryDark}    source="brandPrimary[800]" />
        <TokenRow path="text.brand.primaryMedium"  hex={tokens.text.brand.primaryMedium}  source="brandPrimary[600]" />
        <TokenRow path="text.system.error"         hex={tokens.text.system.error}         source="systemRed[700]" />
        <TokenRow path="text.system.warning"       hex={tokens.text.system.warning}       source="systemYellow[700]" />
        <TokenRow path="text.system.success"       hex={tokens.text.system.success}       source="systemGreen[700]" />
        <TokenRow path="text.system.info"          hex={tokens.text.system.info}          source="systemBlue[700]" />
        <TokenRow path="text.link.primary"         hex={tokens.text.link.primary}         source="brandPrimary[800]" />

        <Typography variant="captionSemiBold" sx={{ mb: 0.5, display: 'block', mt: 3 }}>
          Background
        </Typography>
        <TokenRow path="background.base.white"              hex={tokens.background.base.white}              source="#ffffff" />
        <TokenRow path="background.base.grayLight"          hex={tokens.background.base.grayLight}          source="grayScale[100]" />
        <TokenRow path="background.base.grayDark"           hex={tokens.background.base.grayDark}           source="grayScale[800]" />
        <TokenRow path="background.brand.primaryLight"      hex={tokens.background.brand.primaryLight}      source="brandPrimary[50]" />
        <TokenRow path="background.brand.primaryLight2"     hex={tokens.background.brand.primaryLight2}     source="brandPrimary[100]" />
        <TokenRow path="background.brand.primaryMedium"     hex={tokens.background.brand.primaryMedium}     source="brandPrimary[500]" />
        <TokenRow path="background.brand.primaryDark"       hex={tokens.background.brand.primaryDark}       source="brandPrimary[800]" />
        <TokenRow path="background.system.errorLight"       hex={tokens.background.system.errorLight}       source="systemRed[100]" />
        <TokenRow path="background.system.warningLight"     hex={tokens.background.system.warningLight}     source="systemYellow[100]" />
        <TokenRow path="background.system.successLight"     hex={tokens.background.system.successLight}     source="systemGreen[100]" />
        <TokenRow path="background.system.infoLight"        hex={tokens.background.system.infoLight}        source="systemBlue[100]" />

        <Typography variant="captionSemiBold" sx={{ mb: 0.5, display: 'block', mt: 3 }}>
          Fill
        </Typography>
        <TokenRow path="fill.base.grayVeryLight"      hex={tokens.fill.base.grayVeryLight}      source="grayScale[100]" />
        <TokenRow path="fill.base.grayLight"          hex={tokens.fill.base.grayLight}          source="grayScale[200]" />
        <TokenRow path="fill.base.grayMedium"         hex={tokens.fill.base.grayMedium}         source="grayScale[400]" />
        <TokenRow path="fill.brand.primaryVeryLight"  hex={tokens.fill.brand.primaryVeryLight}  source="brandPrimary[50]" />
        <TokenRow path="fill.brand.primaryLight"      hex={tokens.fill.brand.primaryLight}      source="brandPrimary[200]" />
        <TokenRow path="fill.brand.primaryMedium"     hex={tokens.fill.brand.primaryMedium}     source="brandPrimary[400]" />
        <TokenRow path="fill.brand.primaryDark"       hex={tokens.fill.brand.primaryDark}       source="brandPrimary[800]" />

        <Typography variant="captionSemiBold" sx={{ mb: 0.5, display: 'block', mt: 3 }}>
          Border
        </Typography>
        <TokenRow path="border.base.grayLight"      hex={tokens.border.base.grayLight}      source="grayScale[200]" />
        <TokenRow path="border.base.grayMedium"     hex={tokens.border.base.grayMedium}     source="grayScale[300]" />
        <TokenRow path="border.brand.primaryLight"  hex={tokens.border.brand.primaryLight}  source="brandPrimary[300]" />
        <TokenRow path="border.brand.primaryMedium" hex={tokens.border.brand.primaryMedium} source="brandPrimary[500]" />
        <TokenRow path="border.brand.primaryDark"   hex={tokens.border.brand.primaryDark}   source="brandPrimary[700]" />
        <TokenRow path="border.system.errorMedium"  hex={tokens.border.system.errorMedium}  source="systemRed[400]" />
        <TokenRow path="border.system.errorDark"    hex={tokens.border.system.errorDark}    source="systemRed[600]" />
      </Section>

      {/* ── Tier 3: Component Tokens + full chain examples ───────────────────── */}
      <Section
        badge="TIER 3"
        title="Component Tokens — Full Chain"
        description="Component tokens reference semantic tokens (or primitives when Figma maps directly). Each chain below traces a single hex value through all 3 tiers so you can see exactly why each tier exists."
      >
        <TokenChain
          label="Button contained primary — default background"
          primitive="brandPrimaryScale[500]"
          semantic="tokens.background.brand.primaryMedium"
          component="tokens.components.button.solid.defaultBackground"
          hex={tokens.components.button.solid.defaultBackground}
        />
        <TokenChain
          label="Body text — primary text & input label"
          primitive="grayScale[900]"
          semantic="tokens.text.base.primary"
          component="tokens.components.input.label"
          hex={tokens.components.input.label}
        />
        <TokenChain
          label="Error state — validation text & input error"
          primitive="systemRedScale[700]"
          semantic="tokens.text.system.error"
          component="tokens.components.input.outline.error"
          hex={tokens.components.input.outline.error}
        />
        <TokenChain
          label="Focus ring — input focused border & button focus ring"
          primitive="brandPrimaryScale[700]"
          semantic="tokens.border.brand.primaryDark"
          component="tokens.components.input.outline.borderFocus"
          hex={tokens.components.input.outline.borderFocus}
        />
        <TokenChain
          label="Ghost button — hover background highlight"
          primitive="brandPrimaryScale[100]"
          semantic="tokens.background.brand.primaryLight2"
          component="tokens.components.button.ghost.hoverBackground"
          hex={tokens.components.button.ghost.hoverBackground}
        />
      </Section>
    </Box>
  )
}
