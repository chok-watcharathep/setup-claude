import Box from '@mui/material/Box'
import { DesignSystemSidebar } from '@/features/design-system'

export default function DesignSystemLayout({ children }: { children: React.ReactNode }) {
  return (
    <Box display="flex" minHeight="100vh">
      <Box
        component="aside"
        sx={{
          width: 260,
          flexShrink: 0,
          position: 'sticky',
          top: 0,
          height: '100vh',
          overflowY: 'auto',
          borderRight: '1px solid',
          borderColor: 'divider',
        }}
      >
        <DesignSystemSidebar />
      </Box>
      <Box component="main" sx={{ flex: 1, minWidth: 0 }}>
        {children}
      </Box>
    </Box>
  )
}
