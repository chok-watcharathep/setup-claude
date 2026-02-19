'use client'

import Badge from '@mui/material/Badge'
import Box from '@mui/material/Box'
import Divider from '@mui/material/Divider'
import Typography from '@mui/material/Typography'
import type { BadgeProps } from '@mui/material/Badge'

// ─── Icon placeholder ─────────────────────────────────────────────────────────

function IconBox() {
  return (
    <Box sx={{ width: 24, height: 24, borderRadius: 1, backgroundColor: 'action.hover' }} />
  )
}

// ─── Local helpers ────────────────────────────────────────────────────────────

function Section({ title, description, children }: { title: string; description?: string; children: React.ReactNode }) {
  return (
    <Box component="section" sx={{ mb: 6 }}>
      <Typography variant="h2" sx={{ mb: description ? 0.5 : 2 }}>
        {title}
      </Typography>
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

// ─── Size presets ─────────────────────────────────────────────────────────────
//
// MUI Badge has no native size prop. Use slotProps.badge.sx to override
// the badge pill dimensions for medium and small sizes.
// Large is the default (21px) set in badge.theme.ts.

type BadgeSize = 'small' | 'medium' | 'large'

const SIZE_SLOT_PROPS: Record<BadgeSize, BadgeProps['slotProps']> = {
  large: {
    badge: { sx: { position: 'static', transform: 'none' } },
  },
  medium: {
    badge: {
      sx: {
        position: 'static',
        transform: 'none',
        height: 18,
        paddingLeft: 1,      // theme.spacing(1) = 8px
        paddingRight: 1,
        fontSize: '0.75rem',
        lineHeight: '1.125rem', // 18px
      },
    },
  },
  small: {
    badge: {
      sx: {
        position: 'static',
        transform: 'none',
        height: 16,
        paddingLeft: 0.75,   // theme.spacing(0.75) = 6px
        paddingRight: 0.75,
        fontSize: '0.75rem',
        lineHeight: '1.125rem', // 18px (clipped to 16px container)
        overflow: 'hidden',
      },
    },
  },
}

// ─── Data ─────────────────────────────────────────────────────────────────────

type BadgeColor = 'primary' | 'black' | 'primaryInvert' | 'green' | 'gray' | 'red'

const COLORS: { color: BadgeColor; label: string }[] = [
  { color: 'primary',       label: 'primary' },
  { color: 'black',         label: 'black' },
  { color: 'primaryInvert', label: 'primaryInvert' },
  { color: 'green',         label: 'green' },
  { color: 'gray',          label: 'gray' },
  { color: 'red',           label: 'red' },
]

const SIZES: { size: BadgeSize; label: string }[] = [
  { size: 'large',  label: 'large · 21px' },
  { size: 'medium', label: 'medium · 18px' },
  { size: 'small',  label: 'small · 16px' },
]

// ─── Page ─────────────────────────────────────────────────────────────────────

export default function BadgePage() {
  return (
    <Box sx={{ p: 4, maxWidth: 960 }}>
      <Typography variant="h1" sx={{ mb: 1 }}>
        Badge
      </Typography>
      <Typography variant="body1" sx={{ mb: 6, color: 'text.secondary' }}>
        MUI Badge themed as a pill count/status indicator. Use{' '}
        <Typography variant="bodySSemiBold" component="code">color</Typography> for the 6 HI Design System
        variants. Sizes are controlled via{' '}
        <Typography variant="bodySSemiBold" component="code">slotProps.badge.sx</Typography>{' '}
        (see SIZE_SLOT_PROPS presets above). Badge anchors to children by default;
        add <Typography variant="bodySSemiBold" component="code">{'position: static, transform: none'}</Typography>{' '}
        for standalone display.
      </Typography>

      {/* Colors */}
      <Section title="Colors" description="Six color variants from the HI Design System, shown at large (default) size.">
        <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 3 }}>
          {COLORS.map(({ color, label }) => (
            <Box key={color} sx={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 1 }}>
              <Badge
                badgeContent={99}
                color={color}
                slotProps={SIZE_SLOT_PROPS.large}
              />
              <Typography variant="caption" sx={{ color: 'text.disabled' }}>{label}</Typography>
            </Box>
          ))}
        </Box>
      </Section>

      {/* Sizes */}
      <Section title="Sizes" description="large=21px (default), medium=18px, small=16px. Override via slotProps.badge.sx using SIZE_SLOT_PROPS presets.">
        <Box sx={{ display: 'flex', alignItems: 'flex-end', gap: 4 }}>
          {SIZES.map(({ size, label }) => (
            <Box key={size} sx={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 1 }}>
              <Badge
                badgeContent={99}
                color="primary"
                slotProps={SIZE_SLOT_PROPS[size]}
              />
              <Typography variant="caption" sx={{ color: 'text.disabled' }}>{label}</Typography>
            </Box>
          ))}
        </Box>
      </Section>

      {/* All colors × sizes grid */}
      <Section title="All Colors × Sizes">
        <Box sx={{ display: 'flex', flexDirection: 'column', gap: 4 }}>
          {COLORS.map(({ color, label }) => (
            <Box key={color}>
              <Typography variant="captionSemiBold" sx={{ mb: 1.5, display: 'block', color: 'text.secondary' }}>
                {label}
              </Typography>
              <Box sx={{ display: 'flex', alignItems: 'flex-end', gap: 3 }}>
                {SIZES.map(({ size, label: sizeLabel }) => (
                  <Box key={size} sx={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 1 }}>
                    <Badge
                      badgeContent={99}
                      color={color}
                      slotProps={SIZE_SLOT_PROPS[size]}
                    />
                    <Typography variant="caption" sx={{ color: 'text.disabled' }}>{sizeLabel}</Typography>
                  </Box>
                ))}
              </Box>
            </Box>
          ))}
        </Box>
      </Section>

      {/* Anchored — standard MUI usage */}
      <Section title="Anchored (standard MUI usage)" description="Wrap any element with Badge to pin the count indicator to its corner.">
        <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 5, alignItems: 'flex-end' }}>
          <Box sx={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 1 }}>
            <Badge badgeContent={4} color="primary">
              <IconBox />
            </Badge>
            <Typography variant="caption" sx={{ color: 'text.disabled' }}>primary</Typography>
          </Box>
          <Box sx={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 1 }}>
            <Badge badgeContent={99} color="red">
              <IconBox />
            </Badge>
            <Typography variant="caption" sx={{ color: 'text.disabled' }}>red</Typography>
          </Box>
          <Box sx={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 1 }}>
            <Badge badgeContent={3} color="green">
              <IconBox />
            </Badge>
            <Typography variant="caption" sx={{ color: 'text.disabled' }}>green</Typography>
          </Box>
          <Box sx={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 1 }}>
            <Badge badgeContent={0} color="gray" showZero>
              <IconBox />
            </Badge>
            <Typography variant="caption" sx={{ color: 'text.disabled' }}>gray · showZero</Typography>
          </Box>
          <Box sx={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 1 }}>
            <Badge variant="dot" color="red">
              <IconBox />
            </Badge>
            <Typography variant="caption" sx={{ color: 'text.disabled' }}>variant=dot</Typography>
          </Box>
        </Box>
      </Section>

      {/* Count display */}
      <Section title="Count values" description="Standalone pill showing common count formats.">
        <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 2, alignItems: 'center' }}>
          {[1, 9, 12, 99, '99+'].map((count) => (
            <Badge
              key={count}
              badgeContent={count}
              color="red"
              slotProps={SIZE_SLOT_PROPS.large}
            />
          ))}
        </Box>
      </Section>
    </Box>
  )
}
