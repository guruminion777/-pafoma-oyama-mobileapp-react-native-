import React from 'react'
import ScreenName from '@/Navigators/Navigators'
import { View, TouchableOpacity, Text, Dimensions } from 'react-native'
import { useTheme } from '@/Theme'
import PropTypes from 'prop-types'
import { useTranslation } from 'react-i18next'
import { useNavigation } from '@react-navigation/native'
import { useSelector } from 'react-redux'
import FastImage from 'react-native-fast-image'

const { width } = Dimensions.get('window')
const Footer = ({ choice }) => {
  const { Layout, Fonts, Colors, Common, BackgroundColors, Images } = useTheme()
  const { t } = useTranslation()
  const navigation = useNavigation()

  const newsUnRead = useSelector(state => state.news.newsUnRead)
  const Button = ({ iconName, text, onPress, color }) => {
    return (
      <TouchableOpacity
        onPress={onPress}
        style={[
          {
            height: 70,
            width: width * 0.33,
          },
          Layout.center,
        ]}>
        <View>
          <FastImage style={[{ width: 38, height: 38 }]} source={iconName} tintColor={color} />
          {text == 'news' && Number(newsUnRead) > 0 && (
            <View style={[Layout.rowCenter, BackgroundColors.orange, Common.unRead]}>
              <Text
                style={[
                  Fonts.textTiny,
                  Fonts.textBold,
                  {
                    color: Colors.white,
                  },
                ]}
              >
                {newsUnRead > 99 ? 99 : newsUnRead}
              </Text>
              {newsUnRead > 99 ? (
                <Text
                  style={[
                    Fonts.textBold,
                    Fonts.textSmall,
                    {
                      position: 'absolute',
                      left: 19,
                      bottom: 5,
                      color: Colors.orange,
                    },
                  ]}
                >
                  +
                </Text>
              ) : null}
            </View>
          )}
        </View>
        <Text allowFontScaling={false} style={[Fonts.textSmall, { color: color }]}>
          {t(text)}
        </Text>
      </TouchableOpacity>
    )
  }
  return (
    <View style={[{ height: 70 }, BackgroundColors.grey4]}>
      <View style={[Layout.rowCenter, Layout.justifyContentAround]}>
        <Button
          iconName={Images.news}
          color={choice == 0 ? Colors.yellow : Colors.grey1}
          text="news"
          onPress={() => {
            navigation.navigate(ScreenName.NEWS)
          }}
        />
        <Button
          iconName={Images.historyPoint}
          color={choice == 1 ? Colors.yellow : Colors.grey1}
          text="pointHistory"
          onPress={() => {
            navigation.navigate(ScreenName.MY_POINT_HISTORY)
          }}
        />
        <Button
          iconName={Images.home}
          color={choice == 2 ? Colors.yellow : Colors.grey1}
          text="home"
          onPress={() => {
            navigation.navigate(ScreenName.HOME)
          }}
        />
      </View>
    </View>
  )
}

Footer.propTypes = {
  choice: PropTypes.number,
}

Footer.defaultProps = {}

export default Footer
