import React, { useEffect } from 'react'
import { View, Text, Image } from 'react-native'
import { Brand } from '@/Components'
import { useTheme } from '@/Theme'
import { useTranslation } from 'react-i18next'
import { CommonActions } from '@react-navigation/native'

const SplashLogoutContainer = ({ navigation }) => {
  const { t } = useTranslation()
  const { Fonts, Gutters, Layout, BackgroundColors, Images } = useTheme()

  useEffect(() => {
    setTimeout(() => {
      navigation.dispatch(
        CommonActions.reset({
          index: 1,
          routes: [{ name: 'Login' }],
        })
      )
    }, 1500)
  }, [])

  return (
    <View style={[Layout.fill, Gutters.smallHPadding, BackgroundColors.white]}>
      <View style={[Layout.center, Layout.fill]}>
        <Image source={Images.logoPafoma} style={{ width: 250, height: 250 }} resizeMode={'contain'} />
      </View>
      <View style={[Layout.fill, Layout.colVCenter]}>
        <Text allowFontScaling={false} style={Fonts.textRegular}>
          {t('thanks')}
        </Text>
        <Text allowFontScaling={false} style={Fonts.textRegular}>
          {t('logoutcomplete')}
        </Text>
      </View>
      <View style={[Layout.center, Layout.fill]}>
        <Brand />
      </View>
    </View>
  )
}

export default SplashLogoutContainer
