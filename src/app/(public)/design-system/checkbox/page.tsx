'use client'

import { useState } from 'react'
import Box from '@mui/material/Box'
import Checkbox from '@mui/material/Checkbox'
import Divider from '@mui/material/Divider'
import FormControlLabel from '@mui/material/FormControlLabel'
import Typography from '@mui/material/Typography'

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

// ─── Page ─────────────────────────────────────────────────────────────────────

export default function CheckboxPage() {
  const [checked, setChecked] = useState(false)

  return (
    <Box sx={{ p: 4, maxWidth: 640 }}>
      <Typography variant="h1" sx={{ mb: 1 }}>
        Checkbox
      </Typography>
      <Typography variant="body1" sx={{ mb: 6, color: 'text.secondary' }}>
        Allows selection of one or more items. Unchecked uses a gray-medium border;
        checked and indeterminate use the primary-medium fill with a white icon.
        Disabled states render at 40% opacity.
      </Typography>

      {/* States */}
      <Section title="States (enabled)" description="Unchecked · Checked · Indeterminate">
        <Box sx={{ display: 'flex', gap: 2, alignItems: 'center' }}>
          <Checkbox />
          <Checkbox checked />
          <Checkbox indeterminate />
        </Box>
      </Section>

      {/* States disabled */}
      <Section title="States (disabled)" description="All three states at 40% opacity.">
        <Box sx={{ display: 'flex', gap: 2, alignItems: 'center' }}>
          <Checkbox disabled />
          <Checkbox disabled checked />
          <Checkbox disabled indeterminate />
        </Box>
      </Section>

      {/* With label */}
      <Section title="With label" description="Paired with FormControlLabel.">
        <Box sx={{ display: 'flex', flexDirection: 'column', gap: 1 }}>
          <FormControlLabel control={<Checkbox />} label="Unchecked" />
          <FormControlLabel control={<Checkbox checked />} label="Checked" />
          <FormControlLabel control={<Checkbox indeterminate />} label="Indeterminate" />
          <FormControlLabel control={<Checkbox disabled />} label="Disabled" />
        </Box>
      </Section>

      {/* Interactive */}
      <Section title="Interactive" description="Click to toggle.">
        <FormControlLabel
          control={<Checkbox checked={checked} onChange={(_, v) => setChecked(v)} />}
          label={checked ? 'Checked' : 'Unchecked'}
        />
      </Section>
    </Box>
  )
}
