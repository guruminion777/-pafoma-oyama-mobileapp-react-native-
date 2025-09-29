/*
 * シフト
 */
import React, { useState, useEffect, useMemo, useCallback } from 'react'
import { View, Text, TouchableOpacity, FlatList, ActivityIndicator, ScrollView, Alert } from 'react-native'
import { useTheme } from '@/Theme'
import { useTranslation } from 'react-i18next'
import { Header, Footer } from '@/Components'
import { useNavigation } from '@react-navigation/native'
import moment from 'moment'
import 'moment/locale/ja'
moment.locale('ja')
import ScreenName from '@/Navigators/Navigators'
import { Calendar, LocaleConfig } from 'react-native-calendars'
import { ShiftServices } from '../../Services/ShiftServices'

LocaleConfig.locales.jp = {
  monthNames: ['1月', '2月', '3月', '4月', '5月', '6月', '7月', '8月', '9月', '10月', '11月', '12月'],
  monthNamesShort: ['1月', '2月', '3月', '4月', '5月', '6月', '7月', '8月', '9月', '10月', '11月', '12月'],
  dayNames: ['日', '月', '火', '水', '木', '金', '土'],
  dayNamesShort: ['日', '月', '火', '水', '木', '金', '土'],
  today: '今日',
}
LocaleConfig.defaultLocale = 'jp'

const ShiftContainer = () => {
  const { t } = useTranslation()
  const { Common, Fonts, Gutters, Layout, BorderColors, BackgroundColors, Colors, Images } = useTheme()
  const [loadingList, setLoadingList] = useState(true)
  const [listShift, setListShift] = useState([])
  const [notes, setNotes] = useState([])
  const navigation = useNavigation()
  const [day, setDay] = useState(moment().date())
  const [dayOfWeek, setDayOfWeek] = useState(moment())
  const [month, setMonth] = useState(moment().month() + 1)
  const [year, setYear] = useState(moment().year())

  const [getDay, setGetDay] = useState(`${year}-${month < 10 ? '0' + month : month}-${day < 10 ? '0' + day : day}`)
  const [selected, setSelected] = useState(getDay)
  const [myDay, setMyDay] = useState([])
  const onDayPress = useCallback(d => {
    setSelected(d.dateString)
    setGetDay(d.dateString)
    setDay(d.day)
    setDayOfWeek(d.dateString)
    setMonth(d.month)
    setYear(d.year)
  }, [])

  useEffect(() => {
    dayofmonth(year, month)
    getMyShift(month, year)
  }, [])
  useEffect(() => {
    getListShift()
  }, [getDay])

  const getMyShift = async (m, y) => {
    await ShiftServices.getListMyShift(m, y)
      .then(res => {
        if (res.success) {
          setMyDay(res.data)
        }
      })
      .catch(error => {
        Alert.alert(error.message)
      })
  }
  const getListShift = async () => {
    setLoadingList(true)
    await ShiftServices.getListShiftStaff(getDay)
      .then(res => {
        if (res.success) {
          setListShift(res.data.users)
          setNotes(res.data.notes)
          setLoadingList(false)
        }
      })
      .catch(error => {
        Alert.alert(error.message)
      })
  }

  const renderItem = ({ item }) => (
    <View style={[Layout.row, Gutters.smallMargin]}>
      <Text allowFontScaling={false} style={[Fonts.textSmall, Layout.halfWidth]}>
        {item.time_from ?? '07:00'} - {item.time_to ?? '17:00'}
      </Text>

      <Text allowFontScaling={false} style={Fonts.textSmall}>
        {item.name}
      </Text>
    </View>
  )

  const [daysInMonth, setDayInMonth] = useState([])
  const dayofmonth = (year1, month1) => {
    daysInMonth.splice(0, daysInMonth.length)
    for (let d = 1; d <= moment(`${year1}-${month1}`, 'YYYY-MM').daysInMonth(); d++) {
      daysInMonth.push(moment(d, 'DD').format(`${year1}-${month1 < 10 ? '0' + month1 : month1}-DD`))
      setDayInMonth(daysInMonth)
    }
  }

  const marked = useMemo(() => {
    let myShift = {
      [selected]: {
        weekendStyle: { marked: true, dotColor: 'red' },
        customStyles: {
          container: {
            borderWidth: 2,
            borderRadius: 5,
            borderColor: Colors.blue,
            backgroundColor: Colors.blue,
          },
          text: {
            color: 'white',
            fontWeight: '400',
          },
        },
        selected: true,
        disableTouchEvent: true,
        selectedColor: Colors.blue,
        selectedTextColor: 'white',
      },
    }
    for (let index = 0; index < daysInMonth.length; index++) {
      const element = daysInMonth[index]
      myShift = {
        [element]: {
          customStyles: {
            container: {
              backgroundColor: Colors.white,
            },
            text: {
              color:
                moment(element).day() === 6 ? Colors.blue : moment(element).day() === 0 ? Colors.red1 : Colors.text,
              fontWeight: '400',
            },
          },
        },
        ...myShift,
      }
    }

    const now = moment()
    for (let index = 0; index < myDay.length; index++) {
      const element = myDay[index]
      const target = moment(element)

      myShift = {
        ...myShift,
        [element]: {
          customStyles: {
            container: {
              borderWidth: 2,
              borderRadius: 5,
              borderColor: target.isBefore(now) ? Colors.grey : Colors.orange,
              backgroundColor: target.isBefore(now) ? Colors.grey : Colors.orange,
            },
            text: {
              color: Colors.white,
              fontWeight: '400',
            },
          },
        },
        [selected]: {
          weekendStyle: { marked: true, dotColor: 'red' },
          customStyles: {
            container: {
              borderWidth: 2,
              borderRadius: 5,
              borderColor: Colors.blue,
              backgroundColor: Colors.blue,
            },
            text: {
              color: 'white',
              fontWeight: '400',
            },
          },
          selected: true,
          disableTouchEvent: true,
          selectedColor: Colors.blue,
          selectedTextColor: 'white',
        },
      }
    }
    return myShift
  }, [selected, myDay, daysInMonth])

  return (
    <View style={[Layout.fill, BackgroundColors.white]}>
      <Header isShowBack title={t('shiftManagement1')} rightIcon iconName={Images.shiftManagement} />
      <View style={Layout.fill}>
        <ScrollView showsVerticalScrollIndicator={false}>
          <View>
            <TouchableOpacity
              onPress={() => navigation.navigate(ScreenName.CREATE_SHIFT)}
              style={[Layout.row, Layout.justifyContentFlexEnd]}
            >
              <View
                style={[
                  Layout.center,
                  {
                    width: '30%',
                    borderRadius: 30,
                  },
                  BorderColors.blueBoder2,
                  Gutters.smallMargin,
                ]}
              >
                <Text
                  allowFontScaling={false}
                  style={[Fonts.textTiny, Gutters.smallMargin, { color: Colors.blue }, Fonts.center]}
                >
                  {t('shiftSubmit')}
                </Text>
              </View>
            </TouchableOpacity>
            <Calendar
              theme={{
                'stylesheet.calendar.header': {
                  dayTextAtIndex0: {
                    color: Colors.red3,
                  },
                  dayTextAtIndex6: {
                    color: Colors.blue,
                  },
                },
                textSaturdayColor: 'blue',
                textSundayColor: 'red',
                'stylesheet.day.basic': {
                  dayTextAtIndex0: {
                    color: Colors.red3,
                  },
                  dayTextAtIndex6: {
                    color: Colors.blue,
                  },
                },
                selectedDayBackgroundColor: Colors.blue,
                todayTextColor: Colors.blue,
                dayTextColor: Colors.text,
                arrowColor: Colors.blue,
                monthTextColor: Colors.text,
                textDayFontWeight: '400',
                textMonthFontWeight: 'bold',
                textDayHeaderFontWeight: 'bold',
                textDayFontSize: 16,
                textMonthFontSize: 18,
                textDayHeaderFontSize: 15,
                textSectionTitleColor: Colors.text,
              }}
              style={[BorderColors.blueBoder2, { borderRadius: 10 }, Gutters.smallMargin, Gutters.smallPadding]}
              renderHeader={date => (
                <View style={Layout.row}>
                  <Text style={[Fonts.textRegular, Fonts.textBold]}>{date.getFullYear()}</Text>
                  <Text style={[Fonts.textTiny, Fonts.textBold, { bottom: -7 }]}>年</Text>
                  <Text style={[Fonts.textBold, Fonts.textRegular]}>{date.getMonth() + 1}</Text>
                  <Text style={[Fonts.textBold, Fonts.textTiny, { bottom: -7 }]}>月</Text>
                </View>
              )}
              onMonthChange={m => {
                dayofmonth(m.year, m.month)
                setMyDay([])
                getMyShift(m.month, m.year)
              }}
              markingType={'custom'}
              disableAllTouchEventsForDisabledDays={true}
              hideExtraDays={true}
              enableSwipeMonths={true}
              markedDates={marked}
              onDayPress={onDayPress}
            />

            <View style={[Layout.row, BackgroundColors.blue, Gutters.smallPadding]}>
              <Text allowFontScaling={false} style={[Fonts.textSmall, Fonts.textBold, Fonts.textWhite]}>
                {year}
                {t('year')}
                {month}
                {t('month')}
                {day}
                {t('day')}
              </Text>
              <Text allowFontScaling={false} style={[Fonts.textSmall, Fonts.textBold, Fonts.textWhite]}>
                {' ('}
                {moment(dayOfWeek).format('dd')}
                {') '}
              </Text>
            </View>
            {loadingList ? (
              <ActivityIndicator style={Gutters.regularTPadding} size="large" color={Colors.grey1} />
            ) : listShift.length === 0 ? (
              <View style={{ height: 150 }}>
                <View style={[Gutters.smallPadding, Layout.row]}>
                  <Text allowFontScaling={false} style={[Fonts.textSmall, Gutters.smallLMargin]}>
                    {t('noShift')}
                  </Text>
                </View>
              </View>
            ) : (
              <View style={[Common.body, Gutters.smallHPadding]}>
                {notes.map(s => s.note).filter(s => s).length > 0 && (
                  <Text style={[Fonts.textSmall]}>
                    【メモ】{'\n'}
                    {notes
                      .map(s => s.note)
                      .filter(s => s)
                      .join('\n')}
                    {'\n'}
                  </Text>
                )}
                <Text style={[Fonts.textSmall, Gutters.tinyVPadding]}>
                  {`${t('totalPeople')}：${listShift.length ?? 0}${t('people')}`}
                </Text>
                <View style={Gutters.tinyVPadding}>
                  <FlatList
                    scrollEnabled={false}
                    showsVerticalScrollIndicator={false}
                    data={listShift}
                    keyExtractor={(_, index) => index}
                    renderItem={renderItem}
                  />
                </View>
                {notes.map(s => s.help_note).filter(s => s).length > 0 && (
                  <Text style={[Fonts.textSmall]}>
                    【ヘルプ要員】{'\n'}
                    {notes
                      .map(s => s.help_note)
                      .filter(s => s)
                      .join('\n')}
                  </Text>
                )}
                <View style={{ height: 30 }} />
              </View>
            )}
          </View>
          {/* )} */}
        </ScrollView>
      </View>
      <Footer />
    </View>
  )
}

export default ShiftContainer
