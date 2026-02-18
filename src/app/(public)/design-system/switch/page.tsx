'use client'

import { useState } from 'react'
import Box from '@mui/material/Box'
import Divider from '@mui/material/Divider'
import FormControlLabel from '@mui/material/FormControlLabel'
import Switch from '@mui/material/Switch'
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

export default function SwitchPage() {
  const [checked, setChecked] = useState(false)

  return (
    <Box sx={{ p: 4, maxWidth: 640 }}>
      <Typography variant="h1" sx={{ mb: 1 }}>
        Switch
      </Typography>
      <Typography variant="body1" sx={{ mb: 6, color: 'text.secondary' }}>
        Toggles a single setting on or off. Off uses a gray-medium track; on uses
        fill/brand/primary-dark. Disabled renders at 40% opacity. Focus ring is 2px
        border/brand/primary-dark with 2px offset around the track.
      </Typography>

      {/* States */}
      <Section title="States" description="Off · On · Disabled · Focus (tab to switch)">
        <Box sx={{ display: 'flex', gap: 4, alignItems: 'center' }}>
          <Box sx={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 1 }}>
            <Switch />
            <Typography variant="body2">Off</Typography>
          </Box>
          <Box sx={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 1 }}>
            <Switch defaultChecked />
            <Typography variant="body2">On</Typography>
          </Box>
          <Box sx={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 1 }}>
            <Switch disabled />
            <Typography variant="body2">Disabled</Typography>
          </Box>
          <Box sx={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 1 }}>
            <Switch disabled checked />
            <Typography variant="body2">Disabled on</Typography>
          </Box>
        </Box>
      </Section>

      {/* With label */}
      <Section title="With label" description="Paired with FormControlLabel.">
        <Box sx={{ display: 'flex', flexDirection: 'column', gap: 1 }}>
          <FormControlLabel control={<Switch />} label="Notifications off" />
          <FormControlLabel control={<Switch defaultChecked />} label="Notifications on" />
          <FormControlLabel control={<Switch disabled />} label="Disabled off" />
          <FormControlLabel control={<Switch disabled checked />} label="Disabled on" />
        </Box>
      </Section>

      {/* Interactive */}
      <Section title="Interactive" description="Click to toggle.">
        <FormControlLabel
          control={<Switch checked={checked} onChange={(_, v) => setChecked(v)} />}
          label={checked ? 'On' : 'Off'}
        />
      </Section>
    </Box>
  )
}
