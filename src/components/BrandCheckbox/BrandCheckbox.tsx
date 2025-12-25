import {Checkbox, CheckboxProps} from '@mui/material'
import {CheckBoxOutlineBlank, CheckBox} from '@mui/icons-material'
import {styled} from '@mui/material/styles'

const BrandCheckbox = styled((props: CheckboxProps) => (
  <Checkbox
    icon={
      <CheckBoxOutlineBlank
        sx={{
          color: 'white',
          fontSize: 24,
          bgcolor: 'white',
          borderRadius: 1,
          border: 0,
        }}
      />
    }
    checkedIcon={
      <CheckBox
        sx={{
          border: 0,
          color: '#fcd502',
          fontSize: 24,
          bgcolor: 'black',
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

export default BrandCheckbox
