import React from 'react'
import { View, Image, TouchableOpacity, Text } from 'react-native'
import { useTheme } from '@/Theme'
import FontAwesome5 from 'react-native-vector-icons/FontAwesome5'
import { useTranslation } from 'react-i18next'

const RenderContainer = ({ textTitle, textData, textPoint, color, radius }) => {
  radius = radius ? radius : 10;
  const { Common, Fonts, Layout, Gutters, Colors } = useTheme()
  const { t } = useTranslation()

  return (
    <View
      style={[
        Layout.col,
        {
          borderWidth: 2,
          borderRadius: parseInt(radius),
          borderColor: color,
          margin: 10,
          overflow: 'hidden',
        },
      ]}
    >
      <View
        style={[Layout.fill, Gutters.smallVPadding, { backgroundColor: color }]}
      >
        <Text
          allowFontScaling={false}
          style={[Fonts.textCenter, Fonts.textSmall, { color: Colors.white }]}
        >
          {t(textTitle)}
        </Text>
      </View>
      <View style={[Gutters.largePadding, { color: Colors.text }]}>
        <Text
          allowFontScaling={false}
          style={[
            Fonts.textCenter,
            Fonts.textRegular,
            Fonts.textBold,
            { color: Colors.text },
          ]}
        >
          {t(textData) + t(textPoint)}
        </Text>
      </View>
    </View>
  )
}

export default RenderContainer
