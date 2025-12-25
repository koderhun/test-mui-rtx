import {Box, Typography} from '@mui/material'

interface ProgressProps {
  color?: 'black' | 'white'
  text?: string
  height?: number
  sx?: object
}

export default function Progress({
  color = 'black',
  text,
  height = 10,
  sx,
}: ProgressProps) {
  return (
    <Box sx={{width: '100%', ...sx}}>
      <Box
        sx={{
          width: '100%',
          height: height,
          borderRadius: height / 2,
          bgcolor: color === 'black' ? '#040b11' : 'white',
        }}
      />

      {text && (
        <Typography
          variant="caption"
          color="text.secondary"
          sx={{
            display: 'block',
            textAlign: 'center',
            mt: 0.5,
          }}>
          {text}
        </Typography>
      )}
    </Box>
  )
}
