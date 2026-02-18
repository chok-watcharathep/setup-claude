import Box from '@mui/material/Box'
import Divider from '@mui/material/Divider'
import Typography from '@mui/material/Typography'
import type { TypographyProps } from '@mui/material/Typography'

// ─── Local helpers ────────────────────────────────────────────────────────────

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <Box component="section" sx={{ mb: 6 }}>
      <Typography variant="h2" sx={{ mb: 2 }}>
        {title}
      </Typography>
      <Divider sx={{ mb: 3 }} />
      {children}
    </Box>
  )
}

interface VariantRowProps {
  variant: TypographyProps['variant']
  spec: string
  sample?: string
}

function VariantRow({ variant, spec, sample = 'The quick brown fox jumps over the lazy dog' }: VariantRowProps) {
  return (
    <Box>
      <Box
        sx={{
          display: 'grid',
          gridTemplateColumns: '200px 1fr',
          gap: 3,
          alignItems: 'start',
          py: 2,
        }}
      >
        <Box>
          <Typography
            variant="bodySSemiBold"
            component="code"
            sx={{ display: 'block', color: 'text.secondary', fontFamily: 'monospace' }}
          >
            {variant}
          </Typography>
          <Typography variant="caption" sx={{ color: 'text.disabled' }}>
            {spec}
          </Typography>
        </Box>
        <Typography variant={variant}>{sample}</Typography>
      </Box>
      <Divider />
    </Box>
  )
}

// ─── Page ─────────────────────────────────────────────────────────────────────

export default function TypographyPage() {
  return (
    <Box sx={{ p: 4, maxWidth: 960 }}>
      <Typography variant="h1" sx={{ mb: 1 }}>
        Typography
      </Typography>
      <Typography variant="body1" sx={{ mb: 6, color: 'text.secondary' }}>
        All type variants from the HI Design System.
      </Typography>

      <Section title="Display">
        <VariantRow variant="displayM" spec="56px · 70px · 600 · Responsive" />
        <VariantRow variant="displayS" spec="48px · 60px · 600" />
      </Section>

      <Section title="Headline">
        <VariantRow variant="h1" spec="32px · 48px · 600 · Responsive" />
        <VariantRow variant="h2" spec="24px · 36px · 600" />
        <VariantRow variant="h3" spec="20px · 30px · 600" />
      </Section>

      <Section title="Subtitle">
        <VariantRow variant="subtitle1" spec="20px · 30px · 400 · Responsive" />
      </Section>

      <Section title="Body">
        <VariantRow variant="bodyL" spec="18px · 27px · 400" />
        <VariantRow variant="bodyLSemiBold" spec="18px · 27px · 600" />
        <VariantRow variant="body1" spec="16px · 24px · 400" />
        <VariantRow variant="bodySemiBold" spec="16px · 24px · 600" />
        <VariantRow variant="body2" spec="14px · 21px · 400" />
        <VariantRow variant="bodySSemiBold" spec="14px · 21px · 600" />
      </Section>

      <Section title="Caption">
        <VariantRow variant="caption" spec="12px · 21px · 400" />
        <VariantRow variant="captionSemiBold" spec="12px · 21px · 600" />
      </Section>

      <Section title="Button">
        <VariantRow variant="buttonL" spec="18px · 27px · 600" sample="Button Label Large" />
        <VariantRow variant="button" spec="16px · 24px · 600" sample="Button Label Medium" />
        <VariantRow variant="buttonS" spec="14px · 21px · 600" sample="Button Label Small" />
      </Section>
    </Box>
  )
}
