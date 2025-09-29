import React, { useState } from 'react'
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

import {
  View,
  Text,
  Image,
  TouchableOpacity,
} from 'react-native'
import PropTypes from 'prop-types'
const BarChart = ( {data1, data2,data3, color1, color2, color3}) => {
    const { t } = useTranslation()
    const { Common, Fonts, Gutters, Colors, Images, Layout } = useTheme()
    return (
        <View style={[Layout.center]}>
          <VictoryChart
            responsive={true}
            animate={{
              duration: 200,
              onLoad: { duration: 200 },
            }}
            domainPadding={{ x: 40 }}
            theme={VictoryTheme.material}
          >
            <VictoryAxis
              style={{
                grid: { stroke: '#FFFFFF', strokeWidth: 0.5 },
              }}
            />
            <VictoryAxis
              dependentAxis
              style={{
                grid: { stroke: '#818e99', strokeWidth: 0.5 },
                tickLabels: { fill: 'transparent' },
                axis: { stroke: 'transparent' },
              }}
            />
            <VictoryGroup>
              <VictoryBar
                barRatio={1}
                style={{ data: { fill: color1 } }}
                alignment="middle"
                data = {data1}
                
              />
              <VictoryBar
                barRatio={1}
                style={{ data: { fill: color2 } }}
                alignment="middle"
                data = {data2}
              />
              <VictoryBar
                barRatio={1}
                style={{ data: { fill: color3 } }}
                alignment="middle"
                data = {data3}
              />
            </VictoryGroup>
          </VictoryChart>
        </View>
    )
}

BarChart.propTypes = {
    data1: PropTypes.array
  }
export default BarChart;