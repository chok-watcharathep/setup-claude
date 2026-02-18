'use client'

import Box from '@mui/material/Box'
import Button from '@mui/material/Button'
import Divider from '@mui/material/Divider'
import Typography from '@mui/material/Typography'
import type { ButtonProps } from '@mui/material/Button'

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

interface SizeRowProps {
  variant: ButtonProps['variant']
  color?: ButtonProps['color']
  label: string
}

function SizeRow({ variant, color = 'primary', label }: SizeRowProps) {
  return (
    <Box sx={{ mb: 3 }}>
      <Typography variant="captionSemiBold" sx={{ mb: 1.5, display: 'block', color: 'text.secondary' }}>
        {label}
      </Typography>
      <Box sx={{ display: 'flex', alignItems: 'center', flexWrap: 'wrap', gap: 2 }}>
        <Box sx={{ display: 'flex', flexDirection: 'column', gap: 1, alignItems: 'center' }}>
          <Button variant={variant} color={color} size="small">Button</Button>
          <Typography variant="caption" sx={{ color: 'text.disabled' }}>small</Typography>
        </Box>
        <Box sx={{ display: 'flex', flexDirection: 'column', gap: 1, alignItems: 'center' }}>
          <Button variant={variant} color={color} size="medium">Button</Button>
          <Typography variant="caption" sx={{ color: 'text.disabled' }}>medium</Typography>
        </Box>
        <Box sx={{ display: 'flex', flexDirection: 'column', gap: 1, alignItems: 'center' }}>
          <Button variant={variant} color={color} size="large">Button</Button>
          <Typography variant="caption" sx={{ color: 'text.disabled' }}>large</Typography>
        </Box>

        <Divider orientation="vertical" flexItem sx={{ mx: 1 }} />

        <Box sx={{ display: 'flex', flexDirection: 'column', gap: 1, alignItems: 'center' }}>
          <Button variant={variant} color={color} size="small" disabled>Button</Button>
          <Typography variant="caption" sx={{ color: 'text.disabled' }}>small · disabled</Typography>
        </Box>
        <Box sx={{ display: 'flex', flexDirection: 'column', gap: 1, alignItems: 'center' }}>
          <Button variant={variant} color={color} size="medium" disabled>Button</Button>
          <Typography variant="caption" sx={{ color: 'text.disabled' }}>medium · disabled</Typography>
        </Box>
        <Box sx={{ display: 'flex', flexDirection: 'column', gap: 1, alignItems: 'center' }}>
          <Button variant={variant} color={color} size="large" disabled>Button</Button>
          <Typography variant="caption" sx={{ color: 'text.disabled' }}>large · disabled</Typography>
        </Box>
      </Box>
    </Box>
  )
}

// ─── Page ─────────────────────────────────────────────────────────────────────

export default function ButtonPage() {
  return (
    <Box sx={{ p: 4, maxWidth: 960 }}>
      <Typography variant="h1" sx={{ mb: 1 }}>
        Button
      </Typography>
      <Typography variant="body1" sx={{ mb: 6, color: 'text.secondary' }}>
        Pill-shaped buttons from the HI Design System. Use{' '}
        <Typography variant="bodySSemiBold" component="code">color=&quot;error&quot;</Typography> for
        destructive actions.
      </Typography>

      <Section title="Contained">
        <SizeRow variant="contained" color="primary" label="Primary" />
        <Divider sx={{ my: 3 }} />
        <SizeRow variant="contained" color="error" label="Danger  (color=&quot;error&quot;)" />
      </Section>

      <Section title="Outlined">
        <SizeRow variant="outlined" color="primary" label="Primary" />
        <Divider sx={{ my: 3 }} />
        <SizeRow variant="outlined" color="error" label='Danger (color="error")' />
      </Section>

      <Section title="Ghost">
        <SizeRow variant="ghost" color="primary" label="Primary" />
        <Divider sx={{ my: 3 }} />
        <SizeRow variant="ghost" color="error" label='Danger (color="error")' />
      </Section>
    </Box>
  )
}
