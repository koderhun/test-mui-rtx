import DriveFileRenameOutlineIcon from '@mui/icons-material/DriveFileRenameOutline'
import {Typography, Container, Box, Card} from '@mui/material'
import Heading from './components/Heading/Heading'
import PrimaryTabs from './components/PrimaryTabs/PrimaryTabs'
import CurrencyCard from './components/CurrencyCard/CurrencyCard'
import TwoColumnRow from './components/TwoColumnRow/TwoColumnRow'
import Count from './components/Count/Count'
import Progress from './components/Progress/Progress'
import BrandCheckbox from './components/BrandCheckbox/BrandCheckbox'
import BrandRadio from './components/BrandRadio/BrandRadio'
import './App.css'

function App() {
  return (
    <Container maxWidth="sm">
      <Heading text="Способ вывода" />
      <Box>
        <PrimaryTabs
          tabLabels={['Банки', 'Наличные', 'Курьер']}
          defaultTab={0}
          onChange={(newValue: number) =>
            console.log('Выбрана вкладка:', newValue)
          }
          tabsSx={{mb: 2}}>
          <Box>
            <CurrencyCard
              bankName="Альфа-банк cashe-in"
              rate="1 USDT = 61.55 RUR"
            />
            <Heading text="Объемы" />

            <TwoColumnRow
              leftContent={
                <>
                  <Typography variant="body2" color="text.secondary">
                    Отдаете (лот 1000)
                  </Typography>

                  <Count defaultValue={130000000} currency="Ethereum, ETH" />
                  <Box
                    display="flex"
                    justifyContent="flex-between"
                    width="100%"
                    gap={1}
                    sx={{mt: 2}}>
                    <Progress sx={{width: '50%'}} color="black" text="min" />
                    <Progress sx={{width: '50%'}} color="black" text="50%" />
                  </Box>
                </>
              }
              rightContent={
                <>
                  <Typography variant="body2" color="text.secondary">
                    Получаете (лот 1000)
                  </Typography>
                  <Count defaultValue={1200} currency="Рубль, RUB" />

                  <Box
                    display="flex"
                    justifyContent="flex-between"
                    width="100%"
                    gap={1}
                    sx={{mt: 2}}>
                    <Progress sx={{width: '50%'}} color="white" text="75" />
                    <Progress sx={{width: '50%'}} color="white" text="max" />
                  </Box>
                </>
              }
            />
            <Heading
              text="Реквезиты"
              controlsComponent={
                <Box
                  component="label"
                  gap={1}
                  display="flex"
                  justifyContent="flex-end">
                  <Typography variant="body2" color="text.secondary">
                    Сохранить реквизиты
                  </Typography>
                  <BrandCheckbox />
                </Box>
              }
            />

            <Card
              sx={{
                px: 2.5,
                py: 1.5,
              }}>
              <TwoColumnRow
                leftContent={
                  <Box
                    component="label"
                    display="flex"
                    justifyContent="flex-start"
                    gap={1}>
                    <BrandRadio checked value="Visa" />
                    <Typography variant="body1">Номер карты</Typography>
                  </Box>
                }
                rightContent={
                  <Box
                    component="label"
                    display="flex"
                    justifyContent="flex-start"
                    gap={1}>
                    <BrandRadio value="Visa" />
                    <Typography variant="body1">Номер договора</Typography>
                  </Box>
                }
              />
              <TwoColumnRow
                sx={{mt: 2}}
                leftContent={
                  <Typography
                    variant="h6"
                    component="h2"
                    color="text.secondary">
                    Номер карты
                  </Typography>
                }
                rightContent={
                  <DriveFileRenameOutlineIcon sx={{fontSize: '32px'}} />
                }
              />
            </Card>

            <Card
              sx={{
                mt: 3,
                px: 2.5,
                py: 1.5,
              }}>
              <TwoColumnRow
                leftContent={
                  <Typography
                    variant="h6"
                    component="h2"
                    color="text.secondary">
                    ФИО Владельца
                  </Typography>
                }
                rightContent={
                  <DriveFileRenameOutlineIcon sx={{fontSize: '32px'}} />
                }
              />
            </Card>

            <Card
              sx={{
                mt: 3,
                px: 2.5,
                py: 1.5,
              }}>
              <TwoColumnRow
                leftContent={
                  <Typography
                    variant="h6"
                    component="h2"
                    color="text.secondary">
                    Адрес
                  </Typography>
                }
                rightContent={
                  <DriveFileRenameOutlineIcon sx={{fontSize: '32px'}} />
                }
              />
            </Card>
          </Box>
          <Box>
            <h3>Наличный расчет</h3>
            <p>Информация о наличном расчете...</p>
          </Box>
          <Box>
            <h3>Доставка курьером</h3>
            <p>Детали о доставке курьером...</p>
          </Box>
        </PrimaryTabs>
      </Box>
      <Box></Box>
    </Container>
  )
}

export default App
