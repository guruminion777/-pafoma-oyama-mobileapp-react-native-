import React from 'react'
import { View, Image, TouchableOpacity, Text } from 'react-native'
import { useTheme } from '@/Theme'
import FontAwesome5 from 'react-native-vector-icons/FontAwesome5'
import { useTranslation } from 'react-i18next'

const RenderUnderLine = ({ text, color, image, tintColor }) => {
  const { Common, Fonts, Layout, Gutters, Colors } = useTheme()
  const { t } = useTranslation()

  return (
    <View
      style={[
        Layout.rowCenter,
        Layout.justifyContentCenter,
        Gutters.smallHMargin,
        Gutters.smallBPadding,
        {
          borderBottomWidth: 2,
          borderBottomColor: color,
        },
      ]}
    >
      {image ? (
        <Image
          style={[Layout.tinyLogo, Gutters.smallHMargin]}
          source={image}
          tintColor={tintColor}
        />
      ) : null}
      <Text
        allowFontScaling={false}
        style={[Fonts.textCenter, Fonts.textBold, { color: color }]}
      >
        {t(text)}
      </Text>
    </View>
  )
}

export default RenderUnderLine
