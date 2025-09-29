import React, { useState } from 'react'
import { Header, Footer } from '@/Components'

import {
  View,
  ActivityIndicator,
  Text,
  ScrollView,
  TextInput,
  TouchableOpacity,
} from 'react-native'
import { useTheme } from '@/Theme'
import { useTranslation } from 'react-i18next'

const MessageDetailContainer = ({ route }) => {
  const { t } = useTranslation()
  const { Common, Fonts, Gutters, Layout } = useTheme()
  console.log(route.params)
  return (
    <View style={Layout.fill}>
      <Header rightIcon isShowBack title={t('messageDetail')} />
      <ScrollView showsVerticalScrollIndicator={false}>
        <View style={Layout.row}>
          <Text allowFontScaling={false} style={Fonts.textRegular}>
            Title:{' '}
          </Text>
          <Text allowFontScaling={false} style={Fonts.textRegular}>
            {t(route.params?.title)}
          </Text>
        </View>
        <View style={Layout.row}>
          <Text allowFontScaling={false} style={Fonts.textRegular}>
            Day:{' '}
          </Text>
          <Text allowFontScaling={false} style={Fonts.textRegular}>
            {t(route.params?.day)}
          </Text>
        </View>
      </ScrollView>
    </View>
  )
}

export default MessageDetailContainer
