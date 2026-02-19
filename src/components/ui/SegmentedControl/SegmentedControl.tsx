'use client'

import Box from '@mui/material/Box'
import ButtonBase from '@mui/material/ButtonBase'
import Typography from '@mui/material/Typography'
import useStyles from './SegmentedControl.style'

// ─── Types ────────────────────────────────────────────────────────────────────

export interface SegmentedControlItem {
  value: string
  label: React.ReactNode
  icon?: React.ReactNode
}

export interface SegmentedControlProps {
  items: SegmentedControlItem[]
  value: string
  onChange: (value: string) => void
  label?: string
  optional?: boolean
}

// ─── Component ───────────────────────────────────────────────────────────────

const SegmentedControl = ({
  items,
  value,
  onChange,
  label,
  optional = false,
}: SegmentedControlProps) => {
  const styles = useStyles()

  return (
    <Box sx={styles.root}>
      {label && (
        <Box sx={styles.labelRow}>
          <Typography variant="bodySemiBold" sx={styles.fieldLabel}>
            {label}
          </Typography>
          {optional && (
            <Typography variant="caption" sx={styles.optionalText}>
              (ถ้ามี)
            </Typography>
          )}
        </Box>
      )}

      <Box sx={styles.track}>
        {items.map((item) => {
          const isActive = item.value === value
          return (
            <ButtonBase
              key={item.value}
              onClick={() => onChange(item.value)}
              sx={isActive ? styles.segmentActive : styles.segmentInactive}
              disableRipple
            >
              {item.icon && <Box component="span" sx={styles.icon}>{item.icon}</Box>}
              <Typography variant="bodySSemiBold" sx={styles.segmentLabel}>
                {item.label}
              </Typography>
            </ButtonBase>
          )
        })}
      </Box>
    </Box>
  )
}

export default SegmentedControl
