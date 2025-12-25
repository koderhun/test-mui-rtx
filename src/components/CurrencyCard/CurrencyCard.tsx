import {Card, Box, Typography} from '@mui/material'
import {KeyboardArrowDown} from '@mui/icons-material'

interface CurrencyCardProps {
  bankName?: string
  rate?: string
}

export default function CurrencyCard({
  bankName = '',
  rate = '',
}: CurrencyCardProps) {
  return (
    <Card
      sx={{
        p: '10px 18px',
        borderRadius: 2,
        bgcolor: 'white',
        display: 'flex',
        alignItems: 'center',
        gap: 2,
        boxShadow: 0,
      }}>
      <Box
        sx={{
          width: 38,
          height: 38,
          borderRadius: '50%',
          bgcolor: '#6685bc',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          flexShrink: 0,
        }}>
        <Typography
          sx={{
            color: 'white',
            fontSize: '1.5rem',
            fontWeight: 'normal',
          }}>
          ₽
        </Typography>
      </Box>

      <Box sx={{flexGrow: 1}}>
        <Typography variant="body1" fontWeight="medium">
          {bankName}
        </Typography>
        <Typography variant="body2" color="text.secondary">
          {rate}
        </Typography>
      </Box>

      <KeyboardArrowDown
        sx={{
          color: 'action.active',
          fontSize: '2rem',
          marginRight: '6px',
        }}
      />
    </Card>
  )
}
