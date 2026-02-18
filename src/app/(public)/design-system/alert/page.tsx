'use client'

import Alert from '@mui/material/Alert'
import AlertTitle from '@mui/material/AlertTitle'
import Box from '@mui/material/Box'
import Divider from '@mui/material/Divider'
import Typography from '@mui/material/Typography'

// ─── Types ────────────────────────────────────────────────────────────────────

type AlertSeverity = 'success' | 'error' | 'warning' | 'info'

// ─── Constants ────────────────────────────────────────────────────────────────

const SEVERITIES: AlertSeverity[] = ['success', 'error', 'warning', 'info']

const SEVERITY_LABELS: Record<AlertSeverity, string> = {
  success: 'Success',
  error: 'Error',
  warning: 'Warning',
  info: 'Info',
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

// ─── Page ─────────────────────────────────────────────────────────────────────

export default function AlertPage() {
  return (
    <Box sx={{ p: 4, maxWidth: 640 }}>
      <Typography variant="h1" sx={{ mb: 1 }}>
        Alert
      </Typography>
      <Typography variant="body1" sx={{ mb: 6, color: 'text.secondary' }}>
        Communicates important messages and feedback. Supports four severity levels with
        optional title, icon, and close button.
      </Typography>

      {/* Severities */}
      <Section title="Severities" description="All four severity levels with title, icon, and close button.">
        <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
          {SEVERITIES.map((severity) => (
            <Alert key={severity} severity={severity} onClose={() => {}}>
              <AlertTitle>{SEVERITY_LABELS[severity]}</AlertTitle>
              This is an alert messages!
            </Alert>
          ))}
        </Box>
      </Section>

      {/* Without title */}
      <Section title="Without title" description="Body text only — no AlertTitle.">
        <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
          {SEVERITIES.map((severity) => (
            <Alert key={severity} severity={severity} onClose={() => {}}>
              This is an alert messages!
            </Alert>
          ))}
        </Box>
      </Section>

      {/* Without icon */}
      <Section title="Without icon" description="Pass icon={false} to hide the severity icon.">
        <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
          {SEVERITIES.map((severity) => (
            <Alert key={severity} severity={severity} icon={false} onClose={() => {}}>
              <AlertTitle>{SEVERITY_LABELS[severity]}</AlertTitle>
              This is an alert messages!
            </Alert>
          ))}
        </Box>
      </Section>

      {/* Without close */}
      <Section title="Without close button" description="Omit onClose to hide the action slot.">
        <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
          {SEVERITIES.map((severity) => (
            <Alert key={severity} severity={severity}>
              <AlertTitle>{SEVERITY_LABELS[severity]}</AlertTitle>
              This is an alert messages!
            </Alert>
          ))}
        </Box>
      </Section>
    </Box>
  )
}
