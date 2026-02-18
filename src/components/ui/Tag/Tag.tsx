'use client'

import Box from '@mui/material/Box'
import Typography from '@mui/material/Typography'
import useStyles from './Tag.style'

// ─── Types ────────────────────────────────────────────────────────────────────

export type TagColor = 'gray' | 'red' | 'yellow' | 'green' | 'blue'
export type TagSize = 'xs' | 'sm' | 'md'

export interface TagProps {
  color?: TagColor
  size?: TagSize
  dot?: boolean
  startIcon?: React.ReactNode
  endIcon?: React.ReactNode
  children: React.ReactNode
}

// ─── Typography variant per size ─────────────────────────────────────────────
// xs → caption  (12px / 21px / 400)
// sm → body2    (14px / 21px / 400)
// md → body1    (16px / 24px / 400)

const typographyVariant = {
  xs: 'caption',
  sm: 'body2',
  md: 'body1',
} as const

// ─── Component ───────────────────────────────────────────────────────────────

const Tag = ({
  color = 'gray',
  size = 'xs',
  dot = false,
  startIcon,
  endIcon,
  children,
}: TagProps) => {
  const styles = useStyles({ color, size })

  return (
    <Box component="span" sx={styles.root}>
      {dot && <Box component="span" sx={styles.dot} />}
      {startIcon}
      <Typography variant={typographyVariant[size]} component="span" sx={styles.label}>
        {children}
      </Typography>
      {endIcon}
    </Box>
  )
}

export default Tag
