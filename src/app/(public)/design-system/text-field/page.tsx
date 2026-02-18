'use client'

import Box from '@mui/material/Box'
import Divider from '@mui/material/Divider'
import InputAdornment from '@mui/material/InputAdornment'
import TextField from '@mui/material/TextField'
import Typography from '@mui/material/Typography'
import type { TextFieldProps } from '@mui/material/TextField'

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

interface StateRowProps {
  label: string
  emptyProps?: Partial<TextFieldProps>
  filledProps?: Partial<TextFieldProps>
}

function StateRow({ label, emptyProps = {}, filledProps = {} }: StateRowProps) {
  return (
    <Box sx={{ mb: 4 }}>
      <Typography variant="captionSemiBold" sx={{ mb: 1.5, display: 'block', color: 'text.secondary' }}>
        {label}
      </Typography>
      <Box sx={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: 3, maxWidth: 680 }}>
        <Box>
          <Typography variant="caption" sx={{ display: 'block', mb: 1, color: 'text.disabled' }}>
            empty
          </Typography>
          <TextField label="Label" placeholder="กรอกข้อมูล" fullWidth {...emptyProps} />
        </Box>
        <Box>
          <Typography variant="caption" sx={{ display: 'block', mb: 1, color: 'text.disabled' }}>
            filled
          </Typography>
          <TextField label="Label" defaultValue="Input text" fullWidth {...filledProps} />
        </Box>
      </Box>
    </Box>
  )
}

// ─── Page ─────────────────────────────────────────────────────────────────────

export default function TextFieldPage() {
  return (
    <Box sx={{ p: 4, maxWidth: 960 }}>
      <Typography variant="h1" sx={{ mb: 1 }}>
        Text Field
      </Typography>
      <Typography variant="body1" sx={{ mb: 6, color: 'text.secondary' }}>
        Outlined single-line input from the HI Design System. Click any field to see the focus
        state (purple border).
      </Typography>

      <Section title="States">
        <StateRow label="Default" />
        <StateRow
          label="Error"
          emptyProps={{ error: true, helperText: 'Error message' }}
          filledProps={{ error: true, helperText: 'Error message' }}
        />
        <StateRow
          label="Disabled"
          emptyProps={{ disabled: true, helperText: 'Helper text' }}
          filledProps={{ disabled: true, helperText: 'Helper text' }}
        />
      </Section>

      <Section
        title="Helper Text"
        description="Use helperText for hints, character counts, or assistive context."
      >
        <Box sx={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: 3, maxWidth: 680 }}>
          <TextField
            label="Label"
            placeholder="กรอกข้อมูล"
            helperText="Helper text"
            fullWidth
          />
          <TextField
            label="Label"
            defaultValue="Input text"
            helperText="Helper text"
            fullWidth
          />
        </Box>
      </Section>

      <Section
        title="Required"
        description={`Pass required to show the red asterisk (*) after the label.`}
      >
        <Box sx={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: 3, maxWidth: 680 }}>
          <TextField
            label="Label"
            placeholder="กรอกข้อมูล"
            required
            fullWidth
          />
          <TextField
            label="Label"
            placeholder="กรอกข้อมูล"
            required
            error
            helperText="Error message"
            fullWidth
          />
        </Box>
      </Section>

      <Section
        title="Adornments"
        description="Use InputProps.startAdornment / endAdornment for prefix icons or suffix units."
      >
        <Box sx={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: 3, maxWidth: 680 }}>
          <TextField
            label="Amount"
            placeholder="0.00"
            fullWidth
            InputProps={{
              startAdornment: (
                <InputAdornment position="start">
                  <Typography variant="body2" sx={{ color: 'text.disabled' }}>
                    THB
                  </Typography>
                </InputAdornment>
              ),
            }}
          />
          <TextField
            label="Weight"
            placeholder="0"
            fullWidth
            InputProps={{
              endAdornment: (
                <InputAdornment position="end">
                  <Typography variant="body2" sx={{ color: 'text.disabled' }}>
                    kg
                  </Typography>
                </InputAdornment>
              ),
            }}
          />
          <TextField
            label="Both"
            placeholder="0.00"
            fullWidth
            InputProps={{
              startAdornment: (
                <InputAdornment position="start">
                  <Typography variant="body2" sx={{ color: 'text.disabled' }}>
                    $
                  </Typography>
                </InputAdornment>
              ),
              endAdornment: (
                <InputAdornment position="end">
                  <Typography variant="body2" sx={{ color: 'text.disabled' }}>
                    USD
                  </Typography>
                </InputAdornment>
              ),
            }}
          />
          <TextField
            label="Both · disabled"
            defaultValue="1,234.00"
            disabled
            fullWidth
            InputProps={{
              startAdornment: (
                <InputAdornment position="start">
                  <Typography variant="body2">$</Typography>
                </InputAdornment>
              ),
              endAdornment: (
                <InputAdornment position="end">
                  <Typography variant="body2">USD</Typography>
                </InputAdornment>
              ),
            }}
          />
        </Box>
      </Section>

      <Section
        title="Full Form Example"
        description="Combining label, placeholder, helperText, required, and error together."
      >
        <Box sx={{ display: 'flex', flexDirection: 'column', gap: 3, maxWidth: 340 }}>
          <TextField
            label="First name"
            placeholder="กรอกชื่อ"
            required
            helperText="As shown on your ID card"
            fullWidth
          />
          <TextField
            label="Email"
            placeholder="example@mail.com"
            required
            error
            helperText="Please enter a valid email address"
            defaultValue="not-an-email"
            fullWidth
          />
          <TextField
            label="Phone number"
            placeholder="08X-XXX-XXXX"
            helperText="Optional"
            fullWidth
            InputProps={{
              startAdornment: (
                <InputAdornment position="start">
                  <Typography variant="body2" sx={{ color: 'text.disabled' }}>
                    +66
                  </Typography>
                </InputAdornment>
              ),
            }}
          />
          <TextField label="Notes" placeholder="กรอกข้อมูล" disabled fullWidth />
        </Box>
      </Section>
    </Box>
  )
}
