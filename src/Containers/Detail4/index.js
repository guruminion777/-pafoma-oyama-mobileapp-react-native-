import React, { useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import {
  View,
  ActivityIndicator,
  Text,
  TextInput,
  TouchableOpacity,
  NativeModules,
} from 'react-native'
import { useTheme } from '@/Theme'
import { useTranslation } from 'react-i18next'

const Detail4Container = () => {
  const { t } = useTranslation()
  const { Common, Fonts, Gutters, Layout } = useTheme()

  return (
    <View style={[Layout.fill, Layout.colCenter, Gutters.smallHPadding]}>
      <Text allowFontScaling={false} style={Fonts.textRegular}>
        Detail2Container
      </Text>
    </View>
  )
}

export default Detail4Container
