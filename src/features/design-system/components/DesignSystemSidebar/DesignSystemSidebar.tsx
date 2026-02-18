'use client'

import NextLink from 'next/link'
import { usePathname } from 'next/navigation'
import Box from '@mui/material/Box'
import List from '@mui/material/List'
import ListItemButton from '@mui/material/ListItemButton'
import ListItemText from '@mui/material/ListItemText'
import Typography from '@mui/material/Typography'
import { designSystemNav } from '../../constants'
import useStyles from './DesignSystemSidebar.style'

const test = ''

const DesignSystemSidebar = () => {
  const pathname = usePathname()
  const styles = useStyles()

  return (
    <Box>
      <List sx={styles.list} disablePadding>
        {designSystemNav.map(({ group, items }) => (
          <Box key={group}>
            <Typography variant="captionSemiBold" component="div" sx={styles.groupLabel}>
              {group}
            </Typography>
            {items.map((item) => (
              <ListItemButton
                key={item.href}
                component={NextLink}
                href={item.href}
                selected={pathname === item.href}
                sx={styles.itemButton}
              >
                <ListItemText
                  disableTypography
                  primary={
                    <Typography variant="body2" sx={styles.itemText}>
                      {item.label}
                    </Typography>
                  }
                />
              </ListItemButton>
            ))}
          </Box>
        ))}
      </List>
    </Box>
  )
}

export default DesignSystemSidebar
