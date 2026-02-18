import Box from '@mui/material/Box'
import Divider from '@mui/material/Divider'
import Typography from '@mui/material/Typography'
import { Tag } from '@/components/ui'
import type { TagColor, TagSize } from '@/components/ui'

// ─── Local helpers ────────────────────────────────────────────────────────────

function Section({ title, description, children }: { title: string; description?: string; children: React.ReactNode }) {
  return (
    <Box component="section" sx={{ mb: 6 }}>
      <Typography variant="h2" sx={{ mb: description ? 0.5 : 2 }}>
        {title}
      </Typography>
      {description && (
        <Typography variant="body2" sx={{ mb: 2, color: 'text.secondary' }}>
          {description}
        </Typography>
      )}
      <Divider sx={{ mb: 3 }} />
      {children}
    </Box>
  )
}

const COLORS: TagColor[] = ['gray', 'red', 'yellow', 'green', 'blue']
const SIZES: TagSize[] = ['xs', 'sm', 'md']

// ─── Page ─────────────────────────────────────────────────────────────────────

export default function TagPage() {
  return (
    <Box sx={{ p: 4, maxWidth: 960 }}>
      <Typography variant="h1" sx={{ mb: 1 }}>
        Tag
      </Typography>
      <Typography variant="body1" sx={{ mb: 6, color: 'text.secondary' }}>
        Static colored badge for statuses, categories, and labels. Built as a custom component
        (not MUI Chip) — purely presentational with no interaction states.
      </Typography>

      {/* Colors */}
      <Section title="Colors">
        <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
          {SIZES.map((size) => (
            <Box key={size} sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
              <Typography variant="caption" sx={{ width: 24, color: 'text.disabled', flexShrink: 0 }}>
                {size}
              </Typography>
              {COLORS.map((color) => (
                <Tag key={color} size={size} color={color}>
                  {color}
                </Tag>
              ))}
            </Box>
          ))}
        </Box>
      </Section>

      {/* Sizes */}
      <Section title="Sizes" description="xs uses caption (12px), sm uses body-s (14px), md uses body-m (16px).">
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 3 }}>
          {SIZES.map((size) => (
            <Box key={size} sx={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 1 }}>
              <Tag size={size} color="red">Label text</Tag>
              <Typography variant="caption" sx={{ color: 'text.disabled' }}>{size}</Typography>
            </Box>
          ))}
        </Box>
      </Section>

      {/* Dot */}
      <Section title="Dot" description="Pass dot to show a status indicator circle before the label.">
        <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 2 }}>
          {COLORS.map((color) => (
            <Tag key={color} color={color} dot>
              {color}
            </Tag>
          ))}
        </Box>
      </Section>

      {/* Use cases */}
      <Section title="Use cases">
        <Box sx={{ display: 'flex', flexDirection: 'column', gap: 3, maxWidth: 400 }}>

          <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
            <Typography variant="bodySemiBold" sx={{ width: 160 }}>Tag</Typography>
            <Tag color="red">Label text</Tag>
          </Box>

          <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
            <Typography variant="bodySemiBold" sx={{ width: 160 }}>Tag status</Typography>
            <Tag color="red" dot>Label text</Tag>
          </Box>

          <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
            <Typography variant="bodySemiBold" sx={{ width: 160 }}>All colors + dot</Typography>
            <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 1 }}>
              {COLORS.map((color) => (
                <Tag key={color} color={color} dot>Active</Tag>
              ))}
            </Box>
          </Box>

          <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
            <Typography variant="bodySemiBold" sx={{ width: 160 }}>Inline with text</Typography>
            <Typography variant="body1">
              Status: <Tag color="green" size="xs">Published</Tag>
            </Typography>
          </Box>

        </Box>
      </Section>
    </Box>
  )
}
