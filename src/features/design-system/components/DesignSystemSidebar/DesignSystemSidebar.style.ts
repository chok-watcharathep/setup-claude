import { useTheme } from '@mui/material/styles'
import type { SxProps, Theme } from '@mui/material'

const useStyles = () => {
  const {
    palette: { tokens },
  } = useTheme()

  return {
    list: {
      py: 2,
    } satisfies SxProps<Theme>,

    groupLabel: {
      px: 2,
      pt: 2,
      pb: 0.5,
      color: tokens.text.base.tertiary,
      textTransform: 'uppercase' as const,
      letterSpacing: '0.08em',
    } satisfies SxProps<Theme>,

    itemButton: {
      mx: 1,
      borderRadius: 1,
      '&.Mui-selected': {
        backgroundColor: tokens.fill.brand.primaryVeryLight,
        '& .MuiTypography-root': {
          color: tokens.text.brand.primaryMedium,
        },
        '&:hover': {
          backgroundColor: tokens.fill.brand.primaryVeryLight,
        },
      },
      '&:hover': {
        backgroundColor: tokens.background.base.grayLight,
      },
    } satisfies SxProps<Theme>,

    itemText: {
      color: tokens.text.base.primary,
    } satisfies SxProps<Theme>,
  }
}

export default useStyles
