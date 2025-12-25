import {Box, TextField, IconButton, Typography} from '@mui/material'
import {Add, Remove} from '@mui/icons-material'
import {useState} from 'react'

interface CountProps {
  defaultValue?: number
  currency?: string
  min?: number
  max?: number
  step?: number
  onChange?: (value: number) => void
}

export default function Count({
  defaultValue = 0,
  currency = 'USDT',
  min = 0,
  max = 100000000,
  step = 1,
  onChange,
}: CountProps) {
  const [value, setValue] = useState<number>(defaultValue)

  const handleIncrement = () => {
    const newValue = Math.min(max, value + step)
    setValue(newValue)
    onChange?.(newValue)
  }

  const handleDecrement = () => {
    const newValue = Math.max(min, value - step)
    setValue(newValue)
    onChange?.(newValue)
  }

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const newValue = parseInt(e.target.value) || 0
    const clampedValue = Math.min(max, Math.max(min, newValue))
    setValue(clampedValue)
    onChange?.(clampedValue)
  }

  const btnSx = {
    bgcolor: 'grey.100',
    width: 34,
    height: 34,
    borderRadius: '50%',
    '&:hover': {
      bgcolor: 'grey.200',
    },
  }

  return (
    <Box
      sx={{
        bgcolor: 'white',
        borderRadius: 2,
        outlineOffset: 2,
        transition: 'outline 0.2s ease',
        width: '100%',
        maxWidth: 300,
        p: 1,
        mt: 0.5,
      }}>
      <Typography
        variant="caption"
        color="text.secondary"
        sx={{
          display: 'block',
          textAlign: 'center',
        }}>
        {currency}
      </Typography>

      <Box
        sx={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          gap: 2,
        }}>
        <IconButton onClick={handleDecrement} sx={btnSx}>
          <Remove />
        </IconButton>

        <TextField
          type="number"
          value={value}
          onChange={handleInputChange}
          inputProps={{
            min,
            max,
            step,
            style: {
              textAlign: 'center',
              fontSize: '0.90rem',
              fontWeight: 500,
              padding: 0,
            },
          }}
          sx={{
            flexGrow: 1,
            '& .MuiOutlinedInput-root': {
              '& fieldset': {
                border: 'none',
              },
              '&:hover fieldset': {
                border: 'none',
              },
              '&.Mui-focused fieldset': {
                border: 'none',
              },
              bgcolor: 'transparent',
              boxShadow: 'none',
            },
            '& input': {
              '-moz-appearance': 'textfield',
              '&::-webkit-outer-spin-button': {
                '-webkit-appearance': 'none',
                margin: 0,
              },
              '&::-webkit-inner-spin-button': {
                '-webkit-appearance': 'none',
                margin: 0,
              },
            },
          }}
          variant="outlined"
          size="small"
        />

        <IconButton onClick={handleIncrement} sx={btnSx}>
          <Add />
        </IconButton>
      </Box>
    </Box>
  )
}
