'use client'

import Box from '@mui/material/Box'
import Chip from '@mui/material/Chip'
import Divider from '@mui/material/Divider'
import Typography from '@mui/material/Typography'
import type { ChipProps } from '@mui/material/Chip'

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

interface ChipCellProps {
  label: string
  caption: string
  chipProps?: Partial<ChipProps>
}

function ChipCell({ label, caption, chipProps = {} }: ChipCellProps) {
  return (
    <Box sx={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 1 }}>
      <Chip label={label} {...chipProps} />
      <Typography variant="caption" sx={{ color: 'text.disabled' }}>
        {caption}
      </Typography>
    </Box>
  )
}

const SIZES: { size: ChipProps['size']; label: string; caption: string }[] = [
  { size: 'small',  label: 'small',  caption: 'small (xs · 28px)' },
  { size: 'medium', label: 'medium', caption: 'medium (sm · 36px)' },
  { size: 'large',  label: 'large',  caption: 'large (md · 48px)' },
]

// ─── Page ─────────────────────────────────────────────────────────────────────

export default function ChipPage() {
  return (
    <Box sx={{ p: 4, maxWidth: 960 }}>
      <Typography variant="h1" sx={{ mb: 1 }}>
        Chip
      </Typography>
      <Typography variant="body1" sx={{ mb: 6, color: 'text.secondary' }}>
        Interactive filter and selection chips from the HI Design System. Use{' '}
        <Typography variant="bodySSemiBold" component="code">variant=&quot;outlined&quot;</Typography>{' '}
        (default) for unselected chips and{' '}
        <Typography variant="bodySSemiBold" component="code">variant=&quot;filled&quot; color=&quot;primary&quot;</Typography>{' '}
        for selected chips.
      </Typography>

      {/* States */}
      <Section title="States" description="Default uses outlined (white bg + gray border). Selected uses filled primary (purple). Hover is automatic on CSS :hover.">
        <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 4, alignItems: 'flex-end' }}>
          <ChipCell label="Label text" caption="Default" />
          <ChipCell label="Label text" caption="Selected" chipProps={{ variant: 'filled', color: 'primary' }} />
          <ChipCell label="Label text" caption="Disabled" chipProps={{ disabled: true }} />
          <ChipCell label="Label text" caption="Selected · Disabled" chipProps={{ variant: 'filled', color: 'primary', disabled: true }} />
        </Box>
      </Section>

      {/* Sizes */}
      <Section title="Sizes" description="small=xs (28px), medium=sm (36px), large=md (48px). Border-radius scales with size.">
        <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 4, alignItems: 'flex-end' }}>
          {SIZES.map(({ size, label, caption }) => (
            <ChipCell key={label} label="Label text" caption={caption} chipProps={{ size }} />
          ))}
        </Box>
      </Section>

      {/* States × Sizes grid */}
      <Section title="All States × Sizes">
        <Box sx={{ display: 'flex', flexDirection: 'column', gap: 4 }}>
          {/* Default */}
          <Box>
            <Typography variant="captionSemiBold" sx={{ mb: 1.5, display: 'block', color: 'text.secondary' }}>
              Default (outlined)
            </Typography>
            <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 3, alignItems: 'flex-end' }}>
              {SIZES.map(({ size, caption }) => (
                <ChipCell key={String(size)} label="Label text" caption={caption} chipProps={{ size }} />
              ))}
            </Box>
          </Box>

          <Divider />

          {/* Selected */}
          <Box>
            <Typography variant="captionSemiBold" sx={{ mb: 1.5, display: 'block', color: 'text.secondary' }}>
              Selected (filled · primary)
            </Typography>
            <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 3, alignItems: 'flex-end' }}>
              {SIZES.map(({ size, caption }) => (
                <ChipCell
                  key={String(size)}
                  label="Label text"
                  caption={caption}
                  chipProps={{ size, variant: 'filled', color: 'primary' }}
                />
              ))}
            </Box>
          </Box>

          <Divider />

          {/* Disabled */}
          <Box>
            <Typography variant="captionSemiBold" sx={{ mb: 1.5, display: 'block', color: 'text.secondary' }}>
              Disabled
            </Typography>
            <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 3, alignItems: 'flex-end' }}>
              {SIZES.map(({ size, caption }) => (
                <ChipCell key={String(size)} label="Label text" caption={caption} chipProps={{ size, disabled: true }} />
              ))}
            </Box>
          </Box>
        </Box>
      </Section>

      {/* Delete icon (trailing action) */}
      <Section
        title="With delete icon"
        description="Pass onDelete to render a trailing action icon. The delete icon inherits chip color and size."
      >
        <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 3, alignItems: 'flex-end' }}>
          {SIZES.map(({ size, caption }) => (
            <ChipCell
              key={String(size)}
              label="Label text"
              caption={caption}
              // eslint-disable-next-line @typescript-eslint/no-empty-function
              chipProps={{ size, onDelete: () => {} }}
            />
          ))}
          <ChipCell
            label="Label text"
            caption="Selected · delete"
            // eslint-disable-next-line @typescript-eslint/no-empty-function
            chipProps={{ variant: 'filled', color: 'primary', onDelete: () => {} }}
          />
        </Box>
      </Section>

      {/* Usage patterns */}
      <Section title="Usage patterns">
        <Box sx={{ display: 'flex', flexDirection: 'column', gap: 3, maxWidth: 480 }}>

          <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
            <Typography variant="bodySemiBold" sx={{ width: 160 }}>Filter group</Typography>
            <Box sx={{ display: 'flex', gap: 1, flexWrap: 'wrap' }}>
              <Chip label="All" variant="filled" color="primary" size="small" />
              <Chip label="Design" size="small" />
              <Chip label="Engineering" size="small" />
              <Chip label="Marketing" size="small" />
            </Box>
          </Box>

          <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
            <Typography variant="bodySemiBold" sx={{ width: 160 }}>Mixed sizes</Typography>
            <Box sx={{ display: 'flex', gap: 1.5, alignItems: 'center' }}>
              <Chip label="xs" size="small" />
              <Chip label="sm" size="medium" />
              <Chip label="md" size="large" />
            </Box>
          </Box>

          <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
            <Typography variant="bodySemiBold" sx={{ width: 160 }}>Tags with delete</Typography>
            <Box sx={{ display: 'flex', gap: 1, flexWrap: 'wrap' }}>
              {/* eslint-disable-next-line @typescript-eslint/no-empty-function */}
              <Chip label="React" size="small" onDelete={() => {}} />
              {/* eslint-disable-next-line @typescript-eslint/no-empty-function */}
              <Chip label="TypeScript" size="small" onDelete={() => {}} />
              {/* eslint-disable-next-line @typescript-eslint/no-empty-function */}
              <Chip label="Next.js" size="small" onDelete={() => {}} />
            </Box>
          </Box>

        </Box>
      </Section>
    </Box>
  )
}
