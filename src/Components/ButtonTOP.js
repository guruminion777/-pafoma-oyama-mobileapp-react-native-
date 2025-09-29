import React from 'react'
import { View, Image, TouchableOpacity, Text } from 'react-native'
import { useTheme } from '@/Theme'
import FontAwesome5 from 'react-native-vector-icons/FontAwesome5'
import { useTranslation } from 'react-i18next'
import { useSelector } from 'react-redux'

const ButtonTOP = ({ buttonTop, onPress, badge }) => {
  const { Common, Fonts, Layout, Colors, BackgroundColors } = useTheme()
  const { t } = useTranslation()
  const pointUnRead = useSelector(state => state.point.pointUnRead)
  const kpiUnRead = useSelector(state => state.kpi.kpiUnRead)

  return (
    <View style={Layout.flatLayout}>
      <View
        style={{
          borderWidth: 2,
          padding: 20,
          borderRadius: 200,
          borderColor: Colors.blue,
        }}>
        {/* {buttonTop.text == 'valuePoint' && Number(pointUnRead) > 0 && (
          <View style={[Layout.rowCenter, BackgroundColors.orange, Common.unRead, { marginRight: 70 }]}>
            <Text
              style={[
                Fonts.textTiny,
                Fonts.textBold,
                {
                  color: Colors.white,
                },
              ]}>
              {Number(pointUnRead)}
            </Text>
          </View>
        )} */}
        {buttonTop.text == 'KPI・QSC' && Number(kpiUnRead) > 0 && (
          <View style={[Layout.rowCenter, BackgroundColors.orange, Common.unRead, { marginRight: 70 }]}>
            <Text
              style={[
                Fonts.textTiny,
                Fonts.textBold,
                {
                  color: Colors.white,
                },
              ]}>
              {Number(kpiUnRead)}
            </Text>
          </View>
        )}
        <TouchableOpacity onPress={onPress}>
          <Image style={Layout.tinyLogo} source={buttonTop.iconName} tintColor={Colors.blue} />
        </TouchableOpacity>
        {badge && 
            <View style={[Common.redDotHome, BackgroundColors.orange]} />
        }
      </View>
      <Text
        allowFontScaling={false}
        style={[Fonts.textSmall, Fonts.textBold, Fonts.textCenter, { color: Colors.text }]}>
        {t(buttonTop.text)}
      </Text>
    </View>
  )
}

export default ButtonTOP
