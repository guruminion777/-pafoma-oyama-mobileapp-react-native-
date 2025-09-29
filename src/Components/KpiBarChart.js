import React from 'react'
import { VictoryBar, VictoryChart, VictoryTheme, VictoryLabel, VictoryGroup, VictoryAxis } from 'victory-native'
import { useTheme } from '@/Theme'
import { View } from 'react-native'
import PropTypes from 'prop-types'

const value = ['', 'C', 'B', 'A', 'S']
const CustomLabel = props => {
  const { x, y, text } = props
  return <VictoryLabel x={x} y={y} textAnchor="middle" verticalAnchor="middle" fontSize={14} text={`${value[text]}`} />
}

const KpiBarChart = ({ data1, data2, data3, color1, color2, color3 }) => {
  const { Layout } = useTheme()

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
          tickValues={[1, 2, 3, 4]}
          tickLabelComponent={<CustomLabel />}
          style={{
            grid: { stroke: '#818e99', strokeWidth: 0.5 },
            tickLabels: { fill: 'transparent' },
            axis: { stroke: 'transparent' },
          }}
        />
        <VictoryGroup>
          {data1 && data1.y && (
            <VictoryBar barRatio={1} style={{ data: { fill: color1 } }} alignment="middle" data={data1} />
          )}
          {data2 && data2.y && (
            <VictoryBar barRatio={1} style={{ data: { fill: color2 } }} alignment="middle" data={data2} />
          )}
          {data3 && data3.y && (
            <VictoryBar barRatio={1} style={{ data: { fill: color3 } }} alignment="middle" data={data3} />
          )}
        </VictoryGroup>
      </VictoryChart>
    </View>
  )
}

KpiBarChart.propTypes = {
  data1: PropTypes.array,
}
export default KpiBarChart
