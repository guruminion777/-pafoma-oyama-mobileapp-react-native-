import React, { useState } from 'react'
import PropTypes from 'prop-types'
import { View, Text } from 'react-native'
import { useTheme } from '@/Theme'
import { TouchableOpacity } from 'react-native-gesture-handler'
import moment from 'moment'
import 'moment/locale/ja'

const DAY_OF_WEEK = 7
moment.locale('ja')

const CalendarCustom = ({ data, selectDate, onPress }) => {
  const { Layout, Gutters, Colors, BackgroundColors, Fonts } = useTheme()
  var weekdayshort = moment.weekdaysShort()

  const renderFirstDayOfMonth = () => {
    let blanks = []
    const DATE = new Date()
    // let month = DATE.getMonth();
    // let year = DATE.getFullYear();
    let month = moment().format('MMM').split('月')
    console.log(month)
    let year = moment().format('YYYY')
    let dateObject = moment()
    let firstDay = moment(dateObject).startOf('month').format('d')
    for (let i = 0; i < Number(firstDay); i++) {
      blanks.push(
        <View
          style={[
            { height: 65 },
            Gutters.tinyPadding,
            Layout.fill,
            { borderColor: Colors.grey, borderRightWidth: 1.5 },
          ]}
          key={i}
        >
          <Text allowFontScaling={false}></Text>
        </View>
      )
    }
    let daysInMonth = []
    for (let d = 1; d <= moment().daysInMonth(); d++) {
      daysInMonth.push(
        <View
          style={[
            { height: 65 },
            Gutters.tinyPadding,
            Layout.fill,
            {
              borderColor: Colors.grey,
              borderRightWidth: moment(d, 'DD').format('dd') == '土' ? 0 : 1.5,
              backgroundColor:
                selectDate == d ? Colors.pink3 : Colors.transparent,
            },
          ]}
          key={d}
        >
          <TouchableOpacity onPress={() => onPress(d)}>
            <View style={[{ height: 65 }]}>
              <Text
                allowFontScaling={false}
                style={[
                  Fonts.textTiny,
                  {
                    color:
                      moment(d, 'DD').format('dd') == '日'
                        ? // d % DAY_OF_WEEK == 1
                          Colors.red3
                        : moment(d, 'DD').format('dd') == '土'
                        ? Colors.blue
                        : Colors.text,
                  },
                ]}
              >
                {d}
              </Text>
            </View>
            {/* {handleData(d)} */}
          </TouchableOpacity>
        </View>
      )
    }
    var totalSlots = [...blanks, ...daysInMonth]
    let rows = []
    let cells = []
    totalSlots.forEach((row, i) => {
      if (i % DAY_OF_WEEK !== 0) {
        cells.push(row)
      } else {
        rows.push(cells)
        cells = []
        cells.push(row)
      }
      if (cells.length < DAY_OF_WEEK && i == totalSlots.length - 1) {
        for (let j = cells.length; j < DAY_OF_WEEK; j++) {
          cells.push(
            <View
              style={[
                { height: 65 },
                Gutters.tinyPadding,
                Layout.fill,
                {
                  borderColor: Colors.grey,
                  borderRightWidth: j != DAY_OF_WEEK - 1 ? 1.5 : 0,
                },
              ]}
              key={j}
            >
              <Text allowFontScaling={false}></Text>
            </View>
          )
        }
      }
      if (i === totalSlots.length - 1) {
        rows.push(cells)
      }
    })
    let daysinmonth = rows.map((d, i) => {
      return (
        <View
          key={i}
          style={[
            Layout.row,

            { borderColor: Colors.grey, borderTopWidth: i == 0 ? 0 : 1.5 },
          ]}
        >
          {d}
        </View>
      )
    })
    return daysinmonth
  }

  const handleData = (day) => {
    var value = data.filter((item) => item.day == day)
    return (
      <View
        style={[
          Layout.center,
          { borderRadius: 3 },
          value[0]?.type == 1
            ? BackgroundColors.blue
            : value[0]?.title != null
            ? BackgroundColors.yellow
            : null,
        ]}
      >
        <Text
          allowFontScaling={false}
          numberOfLines={1}
          style={[Fonts.textWhite, { fontSize: 8 }]}
        >
          {value[0]?.title}
        </Text>
      </View>
    )
    //  value[0]?.title;
  }

  return (
    <View
      style={[
        Gutters.tinyMargin,
        { borderWidth: 1.5, borderRadius: 10, borderColor: Colors.grey },
      ]}
    >
      <View style={Layout.row}>
        {weekdayshort.map((item, index) => (
          <View
            style={[
              Gutters.tinyPadding,
              Layout.fill,
              {
                borderColor: Colors.grey,
                borderRightWidth: index != weekdayshort.length - 1 ? 1.5 : 0,
              },
            ]}
            key={index}
          >
            <Text
              allowFontScaling={false}
              style={[
                Fonts.textTiny,
                {
                  color:
                    index == 0
                      ? Colors.red3
                      : index == DAY_OF_WEEK - 1
                      ? Colors.blue
                      : Colors.text,
                },
              ]}
            >
              {item}
            </Text>
          </View>
        ))}
      </View>
      <View>{renderFirstDayOfMonth()}</View>
    </View>
  )
}

CalendarCustom.propTypes = {
  data: PropTypes.array,
}

CalendarCustom.defaultProps = {}

export default CalendarCustom
