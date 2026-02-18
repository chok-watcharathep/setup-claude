import type { ThemeOptions } from '@mui/material/styles'
import { componentTokens } from './tokens.theme'

const al = componentTokens.alert

export const alertTheme: ThemeOptions['components'] = {
  MuiAlert: {
    defaultProps: {
      variant: 'standard',
    },
    styleOverrides: {
      root: {
        borderRadius: 8,
        padding: '12px 8px',
        gap: '4px',
        alignItems: 'flex-start',
        boxShadow: '0px 0px 5px 0px rgba(0, 0, 0, 0.05)',
      },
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
      action: {
        padding: 0,
        marginRight: 0,
        alignItems: 'flex-start',
        '& .MuiIconButton-root': {
          padding: '2px',
          color: 'inherit',
          '& svg': { fontSize: '20px' },
        },
      },
      standardSuccess: {
        backgroundColor: al.success.background,
        color: al.bodyText,
        '& .MuiAlert-icon': { color: al.success.color },
        '& .MuiAlertTitle-root': { color: al.success.color },
      },
      standardError: {
        backgroundColor: al.error.background,
        color: al.bodyText,
        '& .MuiAlert-icon': { color: al.error.color },
        '& .MuiAlertTitle-root': { color: al.error.color },
      },
      standardWarning: {
        backgroundColor: al.warning.background,
        color: al.bodyText,
        '& .MuiAlert-icon': { color: al.warning.color },
        '& .MuiAlertTitle-root': { color: al.warning.color },
      },
      standardInfo: {
        backgroundColor: al.info.background,
        color: al.bodyText,
        '& .MuiAlert-icon': { color: al.info.color },
        '& .MuiAlertTitle-root': { color: al.info.color },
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
