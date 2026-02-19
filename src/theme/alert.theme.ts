import type { ThemeOptions } from '@mui/material/styles'
import { semanticTokens } from './tokens.theme'

export const alertTheme: ThemeOptions['components'] = {
  MuiAlert: {
    defaultProps: {
      variant: 'standard',
    },
    styleOverrides: {
      root: ({ theme }) => ({
        borderRadius: theme.spacing(1),
        padding: theme.spacing(1.5, 1),
        gap: theme.spacing(0.5),
        alignItems: 'flex-start',
        boxShadow: '0px 0px 5px 0px rgba(0, 0, 0, 0.05)',
      }),
      icon: {
        padding: 0,
        marginRight: 0,
        fontSize: '24px',
        opacity: 1,
      },
      message: {
        padding: 0,
        overflow: 'visible',
        fontSize: '0.875rem',
        lineHeight: '1.3125rem',
        flex: 1,
        minWidth: 0,
      },
      action: ({ theme }) => ({
        padding: 0,
        marginRight: 0,
        alignItems: 'flex-start',
        '& .MuiIconButton-root': {
          padding: theme.spacing(0.25),
          color: 'inherit',
          '& svg': { fontSize: '20px' },
        },
      }),
      standardSuccess: {
        backgroundColor: semanticTokens.background.system.successLight,
        color: semanticTokens.text.base.primary,
        '& .MuiAlert-icon': { color: semanticTokens.text.system.success },
        '& .MuiAlertTitle-root': { color: semanticTokens.text.system.success },
      },
      standardError: {
        backgroundColor: semanticTokens.background.system.errorLight,
        color: semanticTokens.text.base.primary,
        '& .MuiAlert-icon': { color: semanticTokens.text.system.error },
        '& .MuiAlertTitle-root': { color: semanticTokens.text.system.error },
      },
      standardWarning: {
        backgroundColor: semanticTokens.background.system.warningLight,
        color: semanticTokens.text.base.primary,
        '& .MuiAlert-icon': { color: semanticTokens.text.system.warning },
        '& .MuiAlertTitle-root': { color: semanticTokens.text.system.warning },
      },
      standardInfo: {
        backgroundColor: semanticTokens.background.system.infoLight,
        color: semanticTokens.text.base.primary,
        '& .MuiAlert-icon': { color: semanticTokens.text.system.info },
        '& .MuiAlertTitle-root': { color: semanticTokens.text.system.info },
      },
    },
  },
  MuiAlertTitle: {
    styleOverrides: {
      root: {
        fontSize: '0.875rem',
        lineHeight: '1.3125rem',
        fontWeight: 600,
        marginBottom: 0,
        marginTop: 0,
      },
    },
  },
}
