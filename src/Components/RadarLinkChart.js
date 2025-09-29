import React, { useState, useEffect } from 'react'
import {
  VictoryChart,
  VictoryArea,
  VictoryGroup,
  VictoryPolarAxis,
  VictoryLabel,
} from 'victory-native'
import { useTheme } from '@/Theme'
import { useTranslation } from 'react-i18next'
import { View, TouchableOpacity, Text, Dimensions } from 'react-native'
import PropTypes from 'prop-types'
import { useNavigation } from '@react-navigation/native'

const { height, width } = Dimensions.get('window')

const MAX_LINE = 9
const RadarLinkChart = ({ name, data, percent, color, skillSheetId, item, itemindex }) => {
  const { t } = useTranslation()
  const [angle, setAngle] = useState(-18)
  const [labelAngle, setLabelAngle] = useState(18)
  const {
    Common,
    Fonts,
    Gutters,
    Layout,
    Images,
    Colors,
    BackgroundColors,
    BorderColors,
  } = useTheme()

  const navigation = useNavigation()

  useEffect(() => {
    let data_length = Object.keys(data[0]).length;
    if(data_length === 5) {
      setAngle(-18);
      setLabelAngle(18);
    } else if(data_length === 6) {
      setAngle(0);
      setLabelAngle(0);
    } else if(data_length === 7) {
      setAngle(13);
      setLabelAngle(-13);
    } else if(data_length === 8) {
      setAngle(22);
      setLabelAngle(-22);
    } else if(data_length === 9) {
      setAngle(-10);
      setLabelAngle(10);
    }else if(data_length === 10) {
      setAngle(0);
      setLabelAngle(0);
    }
  }, [data]);

  const processData = (data) => {
    let array = []    
    const makeDataArray = (index) => {
      if (index != 0)
        return Object.keys(data[0]).map((key) => {
          return { x: key, y: index * 13.4 }
        })
      else
        return Object.keys(data[0]).map((key) => {
          return { x: key, y: data[0][key] }
        })
    }
    for (let index = 1; index < MAX_LINE; index++) {
      array.push(makeDataArray(index))
    }
    array.push(makeDataArray(0))

    return array
  }

  const styleItem = {
    ...Layout.border,
    ...Layout.fill,
    ...Common.smallBorderRadius,
    ...Gutters.tinyVPadding,
    ...Layout.center,
    // ...Layout.shadow,
  }

  return (
    <View>
      <View style={[BackgroundColors.grey4, Gutters.smallBMargin]}>
        {name && (
          <TouchableOpacity
            style={[
              styleItem,
              // getBackgroundColors(index),
              // getBorderColors(index),

              Gutters.smallRMargin,
              {
                width: 170,
                position: 'absolute',
                top: 10,
                left: 10,
                backgroundColor: color,
                borderColor: color,
              },
            ]}
            onPress={() =>
            {
              console.log('itemindex', itemindex);
              navigation.navigate('ListHallSkills', {
                skillSheetId: skillSheetId,
                data: item,
                indexColor: itemindex,
              })
            }
            }
          >
            <Text
              allowFontScaling={false}
              style={[Fonts.textSmall, Fonts.textWhite, Fonts.textBold]}
              numberOfLines={1}
            >
              {name}
            </Text>
            <Text
              allowFontScaling={false}
              style={[Fonts.textSmall, Fonts.textWhite]}
              numberOfLines={1}
            >
              {percent}
            </Text>
            {/* <Text allowFontScaling={false} style={[Fonts.textTiny]}>
          {t('skillList')}
        </Text> */}
          </TouchableOpacity>
        )}

        <View
          style={[
            Layout.center,
            {
              transform: [{ rotate: `${angle}deg` }],
              marginTop: 50
            },
          ]}
        >
          <VictoryChart 
            polar 
            padding={40} 
            height={275}
            >
            <VictoryGroup style={{ data: { fillOpacity: 0 } }}>
              {processData(data).map((item, i) => {
                return (
                  <VictoryArea
                    animate={{
                      duration: 500,
                      onLoad: { duration: 500 },
                    }}
                    key={i}
                    data={item}
                    style={{
                      data: {
                        strokeWidth: i == MAX_LINE - 1 ? 4 : 1,
                        stroke: i == MAX_LINE - 1 ? color : Colors.grey2,
                      },
                    }}
                  />
                )
              })}
            </VictoryGroup>
            <VictoryPolarAxis
              animate={{
                duration: 500,
                easing: 'bounce',
              }}
              style={{
                axis: { stroke: 'transparent' },
                grid: { stroke: 'transparent' },
                // tickLabels: { display: "none", },
                tickLabels: { angle: labelAngle },
              }}
              tickFormat={(tick) => tick.toString()}
              tickLabelComponent={
                <VictoryLabel verticalAnchor={'start'} dy={-5} dx 
                  style={{
                    // autoCorrect : false,
                    fontSize: 10,
                    width: 100,
                    fontVariantLigatures: "none",
                  }}
                />
              }
            />
          </VictoryChart>
        </View>
      </View>
    </View>
  )
}

RadarLinkChart.propTypes = {
  data: PropTypes.array,
}
export default RadarLinkChart
