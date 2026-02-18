'use client'

import { useState } from 'react'
import Box from '@mui/material/Box'
import Divider from '@mui/material/Divider'
import Pagination from '@mui/material/Pagination'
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

export default function PaginationPage() {
  const [page, setPage] = useState(1)

  return (
    <Box sx={{ p: 4, maxWidth: 640 }}>
      <Typography variant="h1" sx={{ mb: 1 }}>
        Pagination
      </Typography>
      <Typography variant="body1" sx={{ mb: 6, color: 'text.secondary' }}>
        Allows users to navigate through paged content. Active page uses a pill shape with
        primary-medium background; inactive pages use rounded-rect (8px) with transparent background.
      </Typography>

      {/* Few pages */}
      <Section title="Few pages (&lt;5)" description="Active page 1, total 5 pages — no ellipsis.">
        <Pagination count={5} page={1} onChange={() => {}} />
      </Section>

      {/* Many pages with ellipsis */}
      <Section title="Many pages (&gt;5)" description="Active page 1, total 20 pages — ellipsis appears.">
        <Pagination count={20} page={1} onChange={() => {}} />
      </Section>

      {/* Interactive */}
      <Section
        title="Interactive"
        description="Click to navigate. Active item follows selection and shows pill shape."
      >
        <Pagination
          count={20}
          page={page}
          onChange={(_, value) => setPage(value)}
        />
      </Section>

      {/* First page disabled prev */}
      <Section title="First page" description="Previous arrow is disabled (opacity 40%) on page 1.">
        <Pagination count={10} page={1} onChange={() => {}} />
      </Section>

      {/* Last page disabled next */}
      <Section title="Last page" description="Next arrow is disabled (opacity 40%) on the last page.">
        <Pagination count={10} page={10} onChange={() => {}} />
      </Section>
    </Box>
  )
}
