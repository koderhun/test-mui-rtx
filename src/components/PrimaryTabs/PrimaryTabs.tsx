import {Tabs, Tab, styled, Box} from '@mui/material'
import React, {useState, ReactNode} from 'react'

const ButtonTab = styled(Tab)(({theme}) => ({
  backgroundColor: '#ffffff',
  border: `1px solid #fff`,
  borderRadius: theme.shape.borderRadius * 3,
  padding: theme.spacing(1.3, 1.5),
  minHeight: 'auto',
  marginRight: theme.spacing(2),
  textTransform: 'none',
  '&.Mui-selected': {
    backgroundColor: theme.palette.primary.main,
    color: theme.palette.primary.contrastText,
    borderColor: theme.palette.primary.main,
    opacity: 0.9,
  },
  '&:hover': {
    opacity: 0.9,
  },
}))

interface TabPanelProps {
  children?: ReactNode
  index: number
  value: number
}

function TabPanel(props: TabPanelProps) {
  const {children, value, index, ...other} = props

  return (
    <div
      role="tabpanel"
      hidden={value !== index}
      id={`tabpanel-${index}`}
      aria-labelledby={`tab-${index}`}
      {...other}>
      {value === index && <Box>{children}</Box>}
    </div>
  )
}

interface PrimaryTabsProps {
  children: ReactNode
  defaultTab?: number
  tabLabels: string[]
  tabsSx?: object
  onChange?: (newValue: number) => void
}

export default function PrimaryTabs({
  children,
  defaultTab = 0,
  tabLabels,
  tabsSx = {},
  onChange,
}: PrimaryTabsProps) {
  const [value, setValue] = useState(defaultTab)

  const handleChange = (event: React.SyntheticEvent, newValue: number) => {
    setValue(newValue)
    if (onChange) {
      onChange(newValue)
    }
  }

  const childrenArray = React.Children.toArray(children)

  return (
    <Box>
      <Tabs
        value={value}
        onChange={handleChange}
        sx={{
          '& .MuiTabs-indicator': {
            display: 'none',
          },
          ...tabsSx,
        }}>
        {tabLabels.map((label, index) => (
          <ButtonTab key={index} label={label} />
        ))}
      </Tabs>

      {childrenArray.map((child, index) => (
        <TabPanel key={index} value={value} index={index}>
          {child}
        </TabPanel>
      ))}
    </Box>
  )
}
