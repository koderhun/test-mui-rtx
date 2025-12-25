import {Box} from '@mui/material'

interface TwoColumnRowProps {
  leftContent: React.ReactNode
  rightContent: React.ReactNode
  spacing?: number
  sx?: object
}

export default function TwoColumnRow({
  leftContent,
  rightContent,
  spacing = 2,
  sx,
}: TwoColumnRowProps) {
  return (
    <Box
      sx={{
        display: 'flex',
        justifyContent: 'space-between',
        width: '100%',
        gap: spacing,
        minWidth: '100px',
        '@media (max-width: 400px)': {
          flexDirection: 'column',
          gap: 1,
        },
        ...sx,
      }}>
      <Box
        sx={{
          width: '100%',
        }}>
        {leftContent}
      </Box>

      <Box
        sx={{
          width: '100%',
          textAlign: 'right',
        }}>
        {rightContent}
      </Box>
    </Box>
  )
}
