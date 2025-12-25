import {Checkbox, CheckboxProps} from '@mui/material'
import {CheckBox} from '@mui/icons-material'
import RadioButtonCheckedIcon from '@mui/icons-material/RadioButtonChecked'
import RadioButtonUncheckedIcon from '@mui/icons-material/RadioButtonUnchecked'

import {styled} from '@mui/material/styles'

const BrandRadio = styled((props: CheckboxProps) => (
  <Checkbox
    icon={
      <RadioButtonUncheckedIcon
        sx={{
          color: '#fcd502',
          fontSize: 28,
          bgcolor: 'white',
          borderRadius: 1,
          border: 0,
        }}
      />
    }
    checkedIcon={
      <RadioButtonCheckedIcon
        sx={{
          border: 0,
          color: '#fcd502',
          fontSize: 28,
          borderRadius: 1,
        }}
      />
    }
    disableRipple
    {...props}
  />
))({
  padding: 0,
})

export default BrandRadio
