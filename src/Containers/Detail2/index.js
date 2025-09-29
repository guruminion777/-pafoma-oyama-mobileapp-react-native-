import React, { useState } from 'react'
import * as Svg from 'react-native-svg'
import {
  VictoryBar,
  VictoryChart,
  VictoryLine,
  VictoryPie,
  VictoryTheme,
  VictoryLabel,
  VictoryGroup,
  VictoryAxis,
} from 'victory-native'
import { useTheme } from '@/Theme'
import { useTranslation } from 'react-i18next'
import { Header, Footer, RenderPanel, BarChart } from '@/Components'

import { View, Text, ScrollView } from 'react-native'

const Detail2Container = () => {
  const { t } = useTranslation()
  const {
    BackgroundColors,
    Fonts,
    MetricsSizes,
    Gutters,
    Colors,
    BorderColors,
    Layout,
  } = useTheme()

  return (
    <View style={[Layout.fill, Gutters.smallHPadding, BackgroundColors.white]}>
      <ScrollView showsVerticalScrollIndicator={false}>
        <RenderPanel textTitle="achievementRate" />
        <View
          style={[
            Layout.col,
            BorderColors.grey2Boder2,
            Gutters.smallHMargin,
            { borderRadius: MetricsSizes.small },
          ]}
        >
          <View
            style={[Layout.fill, Gutters.smallVPadding, BackgroundColors.grey2]}
          >
            <Text
              allowFontScaling={false}
              style={[Fonts.textCenter, Fonts.textSmall, Fonts.textWhite]}
            >
              {t('basics')}
            </Text>
          </View>
          <View style={[Layout.colCenter, Gutters.smallVPadding]}>
            <Text
              allowFontScaling={false}
              style={[Fonts.textCenter, Gutters.tinyPadding]}
            >
              {t('latestImplementationDate') + ': ' + '2022 .06 .03'}
            </Text>
            <Text
              allowFontScaling={false}
              style={[Fonts.textRegular, Fonts.textBold]}
            >
              {t('85') + t('point2')}
            </Text>
            <Text allowFontScaling={false} style={Gutters.tinyPadding}>
              {'( 3' + t('直近実施日') + ':'} {'72'}
              {t('point2') + ' )'}
            </Text>
          </View>
        </View>
        <BarChart
          data1={[{ x: t('twoTimesBefore'), y: 11 }]}
          data2={[{ x: t('lastTime'), y: 18 }]}
          data3={[{ x: t('currentTime'), y: 13 }]}
          color1={Colors.blue1}
          color2={Colors.green1}
          color3={Colors.yellow1}
        />
        <View
          style={[
            Layout.center,
            Gutters.smallVPadding,
            Gutters.smallMargin,
            BorderColors.greyBoder2,
          ]}
        >
          <Text allowFontScaling={false}>{t('comment')}</Text>
        </View>
        <View style={Gutters.largePadding}>
          <Text allowFontScaling={false}>
            店頭前の道路にゴミもなく店頭ゴミ箱も清掃されている
          </Text>
          <Text
            allowFontScaling={false}
            style={[{ color: Colors.icon3 }, Gutters.tinyVPadding]}
          >
            ー 店前の清掃が汚い(ビル入り口まで')
          </Text>
          <Text allowFontScaling={false}>
            店頭前の道路にゴミもなく店頭ゴミ箱も清掃されている
          </Text>
          <Text
            allowFontScaling={false}
            style={[{ color: Colors.icon3 }, Gutters.tinyVPadding]}
          >
            ー 店前の清掃が汚い(ビル入り口まで')
          </Text>
        </View>
      </ScrollView>
    </View>
  )
}

export default Detail2Container
