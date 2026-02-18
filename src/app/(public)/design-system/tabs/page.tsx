'use client'

import { useState } from 'react'
import Box from '@mui/material/Box'
import Divider from '@mui/material/Divider'
import Tab from '@mui/material/Tab'
import Tabs from '@mui/material/Tabs'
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

export default function TabsPage() {
  const [tab1, setTab1] = useState(0)
  const [tab2, setTab2] = useState(0)

  return (
    <Box sx={{ p: 4, maxWidth: 640 }}>
      <Typography variant="h1" sx={{ mb: 1 }}>
        Tabs
      </Typography>
      <Typography variant="body1" sx={{ mb: 6, color: 'text.secondary' }}>
        Navigate between sections of related content. Active tab uses a 2px primary-dark underline
        with semibold text; inactive tabs use a 1px gray underline with regular text.
      </Typography>

      {/* States */}
      <Section title="States" description="Active · Inactive · Hover — shown left to right.">
        <Tabs value={0}>
          <Tab label="Active" />
          <Tab label="Inactive" />
          <Tab label="Inactive" />
        </Tabs>
      </Section>

      {/* Interactive */}
      <Section title="Interactive" description="Click to switch tabs.">
        <Tabs value={tab1} onChange={(_, v) => setTab1(v)}>
          <Tab label="Label" />
          <Tab label="Label" />
          <Tab label="Label" />
          <Tab label="Label" />
        </Tabs>
      </Section>

      {/* More tabs */}
      <Section title="Many tabs" description="Scrollable when tabs overflow the container.">
        <Tabs value={tab2} onChange={(_, v) => setTab2(v)} variant="scrollable" scrollButtons="auto">
          <Tab label="Overview" />
          <Tab label="Details" />
          <Tab label="History" />
          <Tab label="Documents" />
          <Tab label="Comments" />
          <Tab label="Settings" />
        </Tabs>
      </Section>
    </Box>
  )
}
