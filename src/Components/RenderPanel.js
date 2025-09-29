import React from 'react'
import { View, Image, Text } from 'react-native'
import { useTheme } from '@/Theme'
import { useTranslation } from 'react-i18next'

const RenderPanel = ({ textTitle, seat1, seat2, image }) => {
  const { Fonts, Layout, Gutters, Colors } = useTheme()
  const { t } = useTranslation()

  return (
    <View style={[Layout.row, Gutters.smallPadding, Gutters.smallMargin]}>
      <View style={[{ backgroundColor: Colors.text, height: 100, width: 100 }]}>
        <Image
          style={{ width: 100, height: 100 }}
          resizeMode='cover'
          source={{
            uri: image ?? 'https://i.stack.imgur.com/l60Hf.png',
          }}
        />
      </View>
      <View style={[Layout.colCenter, Gutters.smallHMargin, { marginRight: 100}]}>
        <Text allowFontScaling={false} style={[Fonts.textRegular, { color: Colors.text }]}>
        {t(textTitle ?? 'Store Name')}
        </Text>
        { seat2 ?
          <Text allowFontScaling={false} style={[Fonts.textCenter, { color: Colors.text }]}>
            {'('} {seat1 ?? 'OO'} {t('tsubo')} {'/'} {seat2 ?? 'OO'} {t('seat')} {')'}
          </Text> : null }
      </View>
    </View>
  )
}

export default RenderPanel
