import { useTheme } from '@mui/material/styles'
import type { SxProps, Theme } from '@mui/material'
import type { TagColor, TagSize } from './Tag'

const sizeConfig: Record<TagSize, { py: string; px: string; dotSize: number }> = {
  xs: { py: '2px',  px: '8px',  dotSize: 6 },
  sm: { py: '4px',  px: '12px', dotSize: 8 },
  md: { py: '4px',  px: '12px', dotSize: 8 },
}

const useStyles = ({ color, size }: { color: TagColor; size: TagSize }) => {
  const {
    palette: { tokens },
  } = useTheme()

  const { py, px, dotSize } = sizeConfig[size]

  return {
    root: {
      display: 'inline-flex',
      alignItems: 'center',
      gap: '4px',
      paddingTop: py,
      paddingBottom: py,
      paddingLeft: px,
      paddingRight: px,
      borderRadius: '8px',
      backgroundColor: tokens.components.tag.background[color],
    } satisfies SxProps<Theme>,

    dot: {
      flexShrink: 0,
      width: dotSize,
      height: dotSize,
      borderRadius: '50%',
      backgroundColor: tokens.components.tag.text[color],
    } satisfies SxProps<Theme>,

    label: {
      color: tokens.text.base.primary,
    } satisfies SxProps<Theme>,
  }
}

export default useStyles
