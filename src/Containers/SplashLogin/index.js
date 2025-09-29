import React, { useState, useEffect } from 'react'
import { View, Text, Image, Dimensions, Alert } from 'react-native'
import { Brand } from '@/Components'
import { useTheme } from '@/Theme'
import { useTranslation } from 'react-i18next'
import { getToken, saveIdMe } from '../../Utils/Storage'
import ScreenName from '@/Navigators/Navigators'
import { UserServices } from '../../Services/UserServices'

const { height, width } = Dimensions.get('window')
const SplashLoginContainer = ({ navigation }) => {
  const { t } = useTranslation()
  const { Common, Fonts, Gutters, Layout, BackgroundColors, Images } = useTheme()

  useEffect(() => {
    ;(async () => {
      var token = await getToken()
      setTimeout(() => {
        if (token) {
          UserServices.getRole()
            .then(res => {
              if (res.success) {
                saveIdMe(res.data.id.toString())
              }
            })
            .catch(error => {
              Alert.alert(error.message)
            })

          navigation.navigate(ScreenName.HOME)
        } else {
          navigation.navigate(ScreenName.LOGIN)
        }
      }, 1500)
    })()
  }, [navigation])

  return (
    <View style={[Layout.fill, Gutters.smallHPadding, BackgroundColors.white]}>
      <View style={[Layout.center, { height: '15%' }]}></View>
      <View style={[Layout.center, Layout.fill]}>
        <Image source={Images.logoNew} style={{ width: 250, height: 250 }} />
      </View>
      <View style={[Layout.center, Layout.fill]}>
        <Brand />
      </View>
    </View>
  )
}
export default SplashLoginContainer
