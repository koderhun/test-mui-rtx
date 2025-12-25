import {Typography, Box} from '@mui/material'
import styles from './Heading.module.css'

interface HeadingProps {
  text: string
  controlsComponent?: React.ReactNode
  sx?: object
}

export default function Heading({text, controlsComponent, sx}: HeadingProps) {
  return (
    <Box
      className={styles.heading}
      sx={{
        my: 2,
        ...sx,
      }}>
      <Typography variant="h6" component="h2" className={styles.headingTitle}>
        {text}
      </Typography>
      {controlsComponent && (
        <Box className={styles.headingControls}>{controlsComponent}</Box>
      )}
    </Box>
  )
}
