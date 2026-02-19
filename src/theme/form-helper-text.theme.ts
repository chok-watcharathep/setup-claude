import type { ThemeOptions } from '@mui/material/styles'
import { componentTokens } from './tokens.theme'

// body-s-regular (14px / 21px / 400), 4px below the input
// Error state: uses the same error red as the input border

const inp = componentTokens.input

export const formHelperTextTheme: ThemeOptions['components'] = {
  MuiFormHelperText: {
    styleOverrides: {
      root: ({ theme }) => ({
        fontSize: '0.875rem',    // body-s-regular: 14px
        lineHeight: '1.3125rem', // 21px
        fontWeight: 400,
        marginTop: theme.spacing(0.5),
        marginLeft: 0,
        marginRight: 0,
        color: inp.outline.assistiveText,

        '&.Mui-error': {
          color: inp.outline.error,
        },
      }),
    },
  },
}
