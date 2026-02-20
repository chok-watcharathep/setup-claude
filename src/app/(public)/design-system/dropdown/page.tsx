'use client'

import Box from '@mui/material/Box'
import Divider from '@mui/material/Divider'
import FormControl from '@mui/material/FormControl'
import FormHelperText from '@mui/material/FormHelperText'
import InputLabel from '@mui/material/InputLabel'
import MenuItem from '@mui/material/MenuItem'
import Paper from '@mui/material/Paper'
import Select from '@mui/material/Select'
import TextField from '@mui/material/TextField'
import Typography from '@mui/material/Typography'
import type { SelectProps } from '@mui/material/Select'

// ─── Data ─────────────────────────────────────────────────────────────────────

const OPTIONS = [
  { value: 'bkk', label: 'กรุงเทพมหานคร' },
  { value: 'cnx', label: 'เชียงใหม่' },
  { value: 'hkt', label: 'ภูเก็ต' },
  { value: 'kkn', label: 'ขอนแก่น' },
]

// ─── Helpers ──────────────────────────────────────────────────────────────────

function Section({
  title,
  description,
  children,
}: {
  title: string
  description?: string
  children: React.ReactNode
}) {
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

// Placeholder renderValue — shows tertiary-coloured hint text when value is empty
const renderWithPlaceholder =
  (placeholder: string): SelectProps['renderValue'] =>
  (value) => {
    if (!value) {
      return (
        <Typography component="span" sx={{ color: 'text.disabled', fontSize: 'inherit' }}>
          {placeholder}
        </Typography>
      )
    }
    return OPTIONS.find((o) => o.value === value)?.label ?? String(value)
  }

// ─── State row ────────────────────────────────────────────────────────────────

interface StateRowProps {
  label: string
  error?: boolean
  disabled?: boolean
  helperText?: string
}

function StateRow({ label, error = false, disabled = false, helperText }: StateRowProps) {
  return (
    <Box sx={{ mb: 4 }}>
      <Typography
        variant="captionSemiBold"
        sx={{ mb: 1.5, display: 'block', color: 'text.secondary' }}
      >
        {label}
      </Typography>
      <Box sx={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: 3, maxWidth: 680 }}>
        {/* Empty — no selection */}
        <Box>
          <Typography variant="caption" sx={{ display: 'block', mb: 1, color: 'text.disabled' }}>
            empty
          </Typography>
          <TextField
            select
            label="Label"
            fullWidth
            error={error}
            disabled={disabled}
            helperText={helperText}
            slotProps={{
              select: {
                displayEmpty: true,
                renderValue: renderWithPlaceholder('เลือกตัวเลือก'),
              },
            }}
          >
            {OPTIONS.map((o) => (
              <MenuItem key={o.value} value={o.value}>
                {o.label}
              </MenuItem>
            ))}
          </TextField>
        </Box>

        {/* Filled — with selection */}
        <Box>
          <Typography variant="caption" sx={{ display: 'block', mb: 1, color: 'text.disabled' }}>
            filled
          </Typography>
          <TextField
            select
            label="Label"
            fullWidth
            error={error}
            disabled={disabled}
            helperText={helperText}
            defaultValue="bkk"
          >
            {OPTIONS.map((o) => (
              <MenuItem key={o.value} value={o.value}>
                {o.label}
              </MenuItem>
            ))}
          </TextField>
        </Box>
      </Box>
    </Box>
  )
}

// ─── Page ─────────────────────────────────────────────────────────────────────

export default function DropdownPage() {
  return (
    <Box sx={{ p: 4, maxWidth: 960 }}>
      <Typography variant="h1" sx={{ mb: 1 }}>
        Dropdown
      </Typography>
      <Typography variant="body1" sx={{ mb: 6, color: 'text.secondary' }}>
        MUI Select themed to match the HI Design System. The trigger shares the same 48 px outlined
        input style as Text Field. Click any dropdown to open the menu and explore item states.
      </Typography>

      {/* ── States ────────────────────────────────────────────────────────── */}
      <Section title="States">
        <StateRow label="Default" />
        <StateRow label="Error" error helperText="Error message" />
        <StateRow label="Disabled" disabled helperText="Helper text" />
      </Section>

      {/* ── Helper Text ───────────────────────────────────────────────────── */}
      <Section
        title="Helper Text"
        description="Use helperText for hints, requirements, or assistive context."
      >
        <Box sx={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: 3, maxWidth: 680 }}>
          <TextField
            select
            label="Province"
            fullWidth
            helperText="Select the province where you live"
            slotProps={{
              select: {
                displayEmpty: true,
                renderValue: renderWithPlaceholder('เลือกจังหวัด'),
              },
            }}
          >
            {OPTIONS.map((o) => (
              <MenuItem key={o.value} value={o.value}>
                {o.label}
              </MenuItem>
            ))}
          </TextField>
          <TextField
            select
            label="Province"
            fullWidth
            error
            helperText="Please select a province"
            slotProps={{
              select: {
                displayEmpty: true,
                renderValue: renderWithPlaceholder('เลือกจังหวัด'),
              },
            }}
          >
            {OPTIONS.map((o) => (
              <MenuItem key={o.value} value={o.value}>
                {o.label}
              </MenuItem>
            ))}
          </TextField>
        </Box>
      </Section>

      {/* ── Required ──────────────────────────────────────────────────────── */}
      <Section
        title="Required"
        description="Pass required to show the red asterisk (*) after the label."
      >
        <Box sx={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: 3, maxWidth: 680 }}>
          <TextField
            select
            label="Province"
            fullWidth
            required
            slotProps={{
              select: {
                displayEmpty: true,
                renderValue: renderWithPlaceholder('เลือกจังหวัด'),
              },
            }}
          >
            {OPTIONS.map((o) => (
              <MenuItem key={o.value} value={o.value}>
                {o.label}
              </MenuItem>
            ))}
          </TextField>
          <TextField
            select
            label="Province"
            fullWidth
            required
            error
            helperText="Required field"
            slotProps={{
              select: {
                displayEmpty: true,
                renderValue: renderWithPlaceholder('เลือกจังหวัด'),
              },
            }}
          >
            {OPTIONS.map((o) => (
              <MenuItem key={o.value} value={o.value}>
                {o.label}
              </MenuItem>
            ))}
          </TextField>
        </Box>
      </Section>

      {/* ── Multiple ──────────────────────────────────────────────────────── */}
      <Section
        title="Multiple Selection"
        description="Pass multiple to allow selecting more than one option."
      >
        <Box sx={{ maxWidth: 340 }}>
          <FormControl fullWidth>
            <InputLabel shrink>Provinces</InputLabel>
            <Select
              multiple
              defaultValue={['bkk', 'cnx']}
              renderValue={(selected) =>
                (selected as string[])
                  .map((v) => OPTIONS.find((o) => o.value === v)?.label)
                  .join(', ')
              }
            >
              {OPTIONS.map((o) => (
                <MenuItem key={o.value} value={o.value}>
                  {o.label}
                </MenuItem>
              ))}
            </Select>
          </FormControl>
        </Box>
      </Section>

      {/* ── Menu Item States ──────────────────────────────────────────────── */}
      <Section
        title="Menu Item States"
        description="Static display of all MenuItem states within the dropdown Paper."
      >
        <Paper
          elevation={0}
          sx={{
            display: 'inline-block',
            minWidth: 240,
            border: '1px solid',
            borderColor: 'divider',
            borderRadius: 1,
            overflow: 'hidden',
          }}
        >
          <MenuItem>Default</MenuItem>
          <MenuItem className="Mui-focusVisible">Focus / Hover</MenuItem>
          <MenuItem selected>Selected</MenuItem>
          <MenuItem selected className="Mui-focusVisible">
            Selected + Hover
          </MenuItem>
          <MenuItem disabled>Disabled</MenuItem>
        </Paper>
      </Section>

      {/* ── Full Form Example ──────────────────────────────────────────────── */}
      <Section
        title="Full Form Example"
        description="Mixing Dropdown with other inputs in a real form context."
      >
        <Box sx={{ display: 'flex', flexDirection: 'column', gap: 3, maxWidth: 340 }}>
          <TextField label="Full name" placeholder="กรอกชื่อ-นามสกุล" required fullWidth />
          <TextField
            select
            label="Province"
            required
            fullWidth
            slotProps={{
              select: {
                displayEmpty: true,
                renderValue: renderWithPlaceholder('เลือกจังหวัด'),
              },
            }}
          >
            {OPTIONS.map((o) => (
              <MenuItem key={o.value} value={o.value}>
                {o.label}
              </MenuItem>
            ))}
          </TextField>
          <TextField
            select
            label="District"
            fullWidth
            disabled
            helperText="Select a province first"
            slotProps={{
              select: {
                displayEmpty: true,
                renderValue: renderWithPlaceholder('เลือกอำเภอ'),
              },
            }}
          >
            <MenuItem value="">-</MenuItem>
          </TextField>
        </Box>
      </Section>
    </Box>
  )
}
