import React, { useState } from 'react'
import { View, Text, TouchableOpacity, ScrollView } from 'react-native'
import { useTheme } from '@/Theme'
import { useTranslation } from 'react-i18next'
import { Header, Footer, DetailMember, RenderUnderLine } from '@/Components'
import { useNavigation } from '@react-navigation/native'
import ScreenName from '@/Navigators/Navigators'
import { CountUp } from 'use-count-up'

const CustomerPointContainer = ({ route }) => {
  const { t } = useTranslation()
  const { Common, Fonts, Gutters, Layout, Colors, BackgroundColors, Images } = useTheme()
  const navigation = useNavigation()
  const data = route.params
  const [myPoint, setMyPoint] = useState(0)
  const [remainingPoints, setRemainingPoints] = useState(0)
  setTimeout(() => {
    setMyPoint(data?.staff_info.my_point)
  }, 100)
  setTimeout(() => {
    setRemainingPoints(data?.staff_info?.remaining_points)
  }, 400)

  const Button = ({ text, onPress }) => {
    return (
      <TouchableOpacity style={Layout.fullWidth} onPress={onPress}>
        <View style={[Common.button.outline, Gutters.tinyMargin]}>
          <Text allowFontScaling={false} style={[Fonts.textSmall, Fonts.center]}>
            {text}
          </Text>
        </View>
      </TouchableOpacity>
    )
  }

  return (
    <View style={[Layout.fill, BackgroundColors.white]}>
      <Header isShowBack title={t('valuePoint1')} rightIcon iconName={Images.point} />
      <View style={[Common.body, Gutters.smallHPadding]}>
        <ScrollView>
          <View>
            <DetailMember type={1} ishowSendPoint data={data} />
          </View>
        </ScrollView>

        <View style={Common.fill} />
      </View>
      <Footer />
    </View>
  )
}

export default CustomerPointContainer
