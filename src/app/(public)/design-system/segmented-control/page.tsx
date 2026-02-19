'use client'

import { useState } from 'react'
import Box from '@mui/material/Box'
import Divider from '@mui/material/Divider'
import Typography from '@mui/material/Typography'
import { SegmentedControl } from '@/components/ui'
import type { SegmentedControlItem } from '@/components/ui'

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

// ─── Demo items ───────────────────────────────────────────────────────────────

const TWO_ITEMS: SegmentedControlItem[] = [
  { value: 'day', label: 'Day' },
  { value: 'week', label: 'Week' },
]

const THREE_ITEMS: SegmentedControlItem[] = [
  { value: 'list', label: 'List' },
  { value: 'grid', label: 'Grid' },
  { value: 'table', label: 'Table' },
]

const FOUR_ITEMS: SegmentedControlItem[] = [
  { value: 'all', label: 'All' },
  { value: 'active', label: 'Active' },
  { value: 'paused', label: 'Paused' },
  { value: 'ended', label: 'Ended' },
]

const THAI_ITEMS: SegmentedControlItem[] = [
  { value: 'th', label: 'ไทย' },
  { value: 'en', label: 'English' },
]

// ─── Interactive demo wrapper ─────────────────────────────────────────────────

function Demo({ items, defaultValue, label, optional }: {
  items: SegmentedControlItem[]
  defaultValue: string
  label?: string
  optional?: boolean
}) {
  const [value, setValue] = useState(defaultValue)
  return (
    <Box sx={{ display: 'flex', flexDirection: 'column', gap: 1 }}>
      <SegmentedControl
        items={items}
        value={value}
        onChange={setValue}
        label={label}
        optional={optional}
      />
      <Typography variant="caption" sx={{ color: 'text.disabled' }}>
        selected: <strong>{value}</strong>
      </Typography>
    </Box>
  )
}

// ─── Page ─────────────────────────────────────────────────────────────────────

export default function SegmentedControlPage() {
  return (
    <Box sx={{ p: 4, maxWidth: 960 }}>
      <Typography variant="h1" sx={{ mb: 1 }}>
        Segmented Control
      </Typography>
      <Typography variant="body1" sx={{ mb: 6, color: 'text.secondary' }}>
        Single-selection control for switching between mutually exclusive views or modes.
        Built as a custom component — not MUI. Uses{' '}
        <Typography variant="bodySSemiBold" component="code">value</Typography> +{' '}
        <Typography variant="bodySSemiBold" component="code">onChange</Typography>{' '}
        for controlled state.
      </Typography>

      {/* Basic */}
      <Section title="Basic" description="Pass items (value + label) and control the selected value.">
        <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 4 }}>
          <Demo items={TWO_ITEMS} defaultValue="day" />
          <Demo items={THREE_ITEMS} defaultValue="list" />
          <Demo items={FOUR_ITEMS} defaultValue="all" />
        </Box>
      </Section>

      {/* With label */}
      <Section title="With label" description="Pass label to show a field label above the track. Add optional to append (ถ้ามี).">
        <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 4 }}>
          <Demo items={THREE_ITEMS} defaultValue="grid" label="View" />
          <Demo items={TWO_ITEMS} defaultValue="week" label="Period" optional />
        </Box>
      </Section>

      {/* Item counts */}
      <Section title="Item counts" description="Works for any number of segments. Each segment has min-width 80px and grows with label length.">
        <Box sx={{ display: 'flex', flexDirection: 'column', gap: 3 }}>
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 3 }}>
            <Typography variant="caption" sx={{ width: 40, color: 'text.disabled', flexShrink: 0 }}>2</Typography>
            <Demo items={TWO_ITEMS} defaultValue="day" />
          </Box>
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 3 }}>
            <Typography variant="caption" sx={{ width: 40, color: 'text.disabled', flexShrink: 0 }}>3</Typography>
            <Demo items={THREE_ITEMS} defaultValue="list" />
          </Box>
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 3 }}>
            <Typography variant="caption" sx={{ width: 40, color: 'text.disabled', flexShrink: 0 }}>4</Typography>
            <Demo items={FOUR_ITEMS} defaultValue="all" />
          </Box>
        </Box>
      </Section>

      {/* Use cases */}
      <Section title="Use cases">
        <Box sx={{ display: 'flex', flexDirection: 'column', gap: 3, maxWidth: 500 }}>

          <Box sx={{ display: 'flex', alignItems: 'flex-start', gap: 2 }}>
            <Typography variant="bodySemiBold" sx={{ width: 160, pt: 0.5 }}>Language switch</Typography>
            <Demo items={THAI_ITEMS} defaultValue="th" />
          </Box>

          <Box sx={{ display: 'flex', alignItems: 'flex-start', gap: 2 }}>
            <Typography variant="bodySemiBold" sx={{ width: 160, pt: 0.5 }}>View mode</Typography>
            <Demo items={THREE_ITEMS} defaultValue="grid" label="Layout" optional />
          </Box>

          <Box sx={{ display: 'flex', alignItems: 'flex-start', gap: 2 }}>
            <Typography variant="bodySemiBold" sx={{ width: 160, pt: 0.5 }}>Status filter</Typography>
            <Demo items={FOUR_ITEMS} defaultValue="active" label="Status" />
          </Box>

        </Box>
      </Section>
    </Box>
  )
}
