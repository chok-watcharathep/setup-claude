import Box from '@mui/material/Box'
import Divider from '@mui/material/Divider'
import Link from '@mui/material/Link'
import Typography from '@mui/material/Typography'

// ─── Local helpers ────────────────────────────────────────────────────────────

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <Box component="section" sx={{ mb: 6 }}>
      <Typography variant="h2" sx={{ mb: 2 }}>
        {title}
      </Typography>
      <Divider sx={{ mb: 3 }} />
      {children}
    </Box>
  )
}

// ─── Page ─────────────────────────────────────────────────────────────────────

export default function LinkPage() {
  return (
    <Box sx={{ p: 4, maxWidth: 960 }}>
      <Typography variant="h1" sx={{ mb: 1 }}>
        Link
      </Typography>
      <Typography variant="body1" sx={{ mb: 6, color: 'text.secondary' }}>
        Inline text links. Size is controlled by the{' '}
        <Typography variant="bodySSemiBold" component="code">variant</Typography> prop.
        Use{' '}
        <Typography variant="bodySSemiBold" component="code">aria-disabled=&quot;true&quot;</Typography>{' '}
        for the disabled state.
      </Typography>

      <Section title="Sizes">
        <Box sx={{ display: 'flex', flexDirection: 'column', gap: 3 }}>
          {/* link-md */}
          <Box>
            <Typography variant="captionSemiBold" sx={{ display: 'block', mb: 1, color: 'text.secondary' }}>
              link-md — variant=&quot;bodySemiBold&quot; — 16px / 24px
            </Typography>
            <Typography variant="body1">
              Visit our{' '}
              <Link href="#" variant="bodySemiBold">
                documentation page
              </Link>{' '}
              to learn more about the design system.
            </Typography>
          </Box>

          <Divider />

          {/* link-sm */}
          <Box>
            <Typography variant="captionSemiBold" sx={{ display: 'block', mb: 1, color: 'text.secondary' }}>
              link-sm — variant=&quot;bodySSemiBold&quot; — 14px / 21px
            </Typography>
            <Typography variant="body2">
              Visit our{' '}
              <Link href="#" variant="bodySSemiBold">
                documentation page
              </Link>{' '}
              to learn more about the design system.
            </Typography>
          </Box>

          <Divider />

          {/* caption */}
          <Box>
            <Typography variant="captionSemiBold" sx={{ display: 'block', mb: 1, color: 'text.secondary' }}>
              caption — variant=&quot;captionSemiBold&quot; — 12px / 18px
            </Typography>
            <Typography variant="caption">
              Visit our{' '}
              <Link href="#" variant="captionSemiBold">
                documentation page
              </Link>{' '}
              to learn more.
            </Typography>
          </Box>
        </Box>
      </Section>

      <Section title="States">
        <Box sx={{ display: 'flex', flexDirection: 'column', gap: 3 }}>
          <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 4, alignItems: 'center' }}>
            <Box>
              <Typography variant="captionSemiBold" sx={{ display: 'block', mb: 1, color: 'text.secondary' }}>
                Default
              </Typography>
              <Link href="#" variant="bodySemiBold">Text link</Link>
            </Box>
            <Box>
              <Typography variant="captionSemiBold" sx={{ display: 'block', mb: 1, color: 'text.secondary' }}>
                Hover / Pressed — CSS state
              </Typography>
              <Link
                href="#"
                variant="bodySemiBold"
                sx={{ color: 'primary.600', textDecoration: 'underline' }}
              >
                Text link
              </Link>
            </Box>
            <Box>
              <Typography variant="captionSemiBold" sx={{ display: 'block', mb: 1, color: 'text.secondary' }}>
                Disabled
              </Typography>
              <Link href="#" variant="bodySemiBold" aria-disabled="true">
                Text link
              </Link>
            </Box>
          </Box>
        </Box>
      </Section>
    </Box>
  )
}
