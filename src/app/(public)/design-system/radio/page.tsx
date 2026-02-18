'use client'

import { useState } from 'react'
import Box from '@mui/material/Box'
import Divider from '@mui/material/Divider'
import FormControl from '@mui/material/FormControl'
import FormControlLabel from '@mui/material/FormControlLabel'
import Radio from '@mui/material/Radio'
import RadioGroup from '@mui/material/RadioGroup'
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

export default function RadioPage() {
  const [value, setValue] = useState('a')

  return (
    <Box sx={{ p: 4, maxWidth: 640 }}>
      <Typography variant="h1" sx={{ mb: 1 }}>
        Radio
      </Typography>
      <Typography variant="body1" sx={{ mb: 6, color: 'text.secondary' }}>
        Allows selection of a single item from a group. Unselected uses a gray-medium border;
        selected uses fill/brand/primary-dark (#5f18bf). Disabled icon fades to 40% opacity
        while the label switches to text/base/tertiary.
      </Typography>

      {/* States */}
      <Section title="States (enabled)" description="Unselected · Selected">
        <Box sx={{ display: 'flex', gap: 3 }}>
          <FormControlLabel control={<Radio />} label="Unselected" />
          <FormControlLabel control={<Radio checked />} label="Selected" />
        </Box>
      </Section>

      {/* States disabled */}
      <Section title="States (disabled)" description="Icon at 40% opacity · label uses text/base/tertiary.">
        <Box sx={{ display: 'flex', gap: 3 }}>
          <FormControlLabel control={<Radio disabled />} label="Unselected" />
          <FormControlLabel control={<Radio disabled checked />} label="Selected" />
        </Box>
      </Section>

      {/* Group interactive */}
      <Section title="Radio group" description="Only one option can be selected at a time.">
        <FormControl>
          <RadioGroup value={value} onChange={(_, v) => setValue(v)}>
            <FormControlLabel value="a" control={<Radio />} label="Option A" />
            <FormControlLabel value="b" control={<Radio />} label="Option B" />
            <FormControlLabel value="c" control={<Radio />} label="Option C" />
          </RadioGroup>
        </FormControl>
      </Section>

      {/* Group disabled */}
      <Section title="Radio group (disabled)">
        <FormControl disabled>
          <RadioGroup value="a">
            <FormControlLabel value="a" control={<Radio />} label="Selected option" />
            <FormControlLabel value="b" control={<Radio />} label="Unselected option" />
          </RadioGroup>
        </FormControl>
      </Section>
    </Box>
  )
}
