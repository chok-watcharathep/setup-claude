import { createTheme } from '@mui/material/styles'
import { baseTheme, brandTertiaryScale } from './base.theme'
import { typographyTheme } from './typography.theme'
import { alertTheme } from './alert.theme'
import { badgeTheme } from './badge.theme'
import { buttonTheme } from './button.theme'
import { chipTheme } from './chip.theme'
import { cardTheme } from './card.theme'
import { checkboxTheme } from './checkbox.theme'
import { containerTheme } from './container.theme'
import { dialogTheme } from './dialog.theme'
import { formHelperTextTheme } from './form-helper-text.theme'
import { linkTheme } from './link.theme'
import { paginationTheme } from './pagination.theme'
import { paperTheme } from './paper.theme'
import { progressbarTheme } from './progressbar.theme'
import { radioTheme } from './radio.theme'
import { menuItemTheme } from './menu-item.theme'
import { selectTheme } from './select.theme'
import { switchTheme } from './switch.theme'
import { tabsTheme } from './tabs.theme'
import { textFieldTheme } from './text-field.theme'
import { tooltipTheme } from './tooltip.theme'

const theme = createTheme(baseTheme, {
  palette: {
    tertiary: baseTheme.palette.augmentColor({
      color: {
        main: brandTertiaryScale[500],
        light: brandTertiaryScale[300],
        dark: brandTertiaryScale[700],
      },
      name: 'tertiary',
    }),
  },
  typography: typographyTheme,
  components: {
    MuiTypography: {
      defaultProps: {
        variantMapping: {
          displayM: 'h1',
          displayS: 'h2',
          bodyL: 'p',
          bodyLSemiBold: 'p',
          bodySemiBold: 'p',
          bodySSemiBold: 'p',
          captionSemiBold: 'span',
          buttonL: 'span',
          buttonS: 'span',
        },
      },
    },
    ...alertTheme,
    ...badgeTheme,
    ...buttonTheme,
    ...chipTheme,
    ...cardTheme,
    ...checkboxTheme,
    ...containerTheme,
    ...dialogTheme,
    ...formHelperTextTheme,
    ...linkTheme,
    ...paginationTheme,
    ...paperTheme,
    ...progressbarTheme,
    ...radioTheme,
    ...menuItemTheme,
    ...selectTheme,
    ...switchTheme,
    ...tabsTheme,
    ...textFieldTheme,
    ...tooltipTheme,
  },
})

export default theme
