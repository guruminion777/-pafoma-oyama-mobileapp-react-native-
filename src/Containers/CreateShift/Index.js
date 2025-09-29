/*
 * シフト提出
 */
import React, { useState, useEffect } from 'react'
import { View, Text, TouchableOpacity, ScrollView, Dimensions, Alert, StyleSheet } from 'react-native'
import { useTheme } from '@/Theme'
import { useTranslation } from 'react-i18next'
import { Header, Footer, BaseModal } from '@/Components'
import { useNavigation } from '@react-navigation/native'
import LoadingView from '@/Components/loadingModal'
import CheckBox from '@react-native-community/checkbox'
import MaterialIcons from 'react-native-vector-icons/MaterialIcons'
import DatePicker from 'react-native-date-picker'
import Icon from 'react-native-vector-icons/AntDesign'
import moment from 'moment'
import 'moment/locale/ja'
import { ShiftServices } from '@/Services/ShiftServices'

moment.locale('ja')
const { width } = Dimensions.get('window')

const CreateShiftContainer = () => {
  const { t } = useTranslation()

  const { Common, Images, Fonts, Gutters, Layout, BorderColors, BackgroundColors, Colors } = useTheme()
  const navigation = useNavigation()
  const [dateString1, setDateString1] = useState(moment().year())
  const [dateString2, setDateString2] = useState(moment().month() + 1)
  const [shiftData, setShiftData] = useState([])
  const [openDateFrom, setOpenDateFrom] = useState(null)
  const [openDateTo, setOpenDateTo] = useState(null)
  const [loadingSubmit, setLoadingSubmit] = useState(false)
  const [daysInMonth, setDayInMonth] = useState([])
  const [isOpenConfirm, setIsOpenConfirm] = useState(false)
  const [isSuccess, setSuccess] = useState(false)
  const [isNoShift, setIsNoShift] = useState(false)
  const [messageSuccess, setMessageSuccess] = useState()
  const [calendar, setCalendar] = useState([])
  const [applicated, setApplicated] = useState(false)
  const [count, setCount] = useState(0)
  const [submitDataShift, setSubmitShiftData] = useState([])

  const time = new Date(2000, 0, 1, 0, 0)

  const getCalendar = day => {
    const mDay = moment(day).day()

    if (mDay === 8) {
      return
    }

    return calendar.find(c => c.calendar_id % 7 === mDay)
  }

  const calendarMinTime = day => {
    const cal = getCalendar(day)

    if (!cal || !cal.time_start) {
      return
    }

    const [hour] = cal.time_start.split(':')

    return moment(day).hour(hour).startOf('hour').toDate()
  }

  const calendarMaxTime = day => {
    const cal = getCalendar(day)

    if (!cal || !cal.time_end) {
      return
    }

    const [hour] = cal.time_end.split(':')

    return moment(day).hour(hour).startOf('hour').toDate()
  }

  const styles = StyleSheet.create({
    border: {
      borderBottomWidth: 2,
      borderEndWidth: 2,
      borderStartWidth: 2,
      borderColor: Colors.grey,
    },
  })
  useEffect(() => {
    getDayOfMonth(dateString1, dateString2)
  }, [])
  const getDayOfMonth = (year, month) => {
    let temp = []
    const year1 = moment().year()
    const month1 = moment().month() + 1

    // 翌月をまたぐことがあるので余分に日付を追加
    const totalDays = moment(`${year1}-${month1.toString().padStart(2, '0')}`, 'YYYY-MM').daysInMonth() + 31

    if (year === year1 && month === month1) {
      let day = moment()

      for (let i = day.day(); i < totalDays; i++) {
        day = day.add(1, 'day')
        const currentMonth = (day.month() + 1).toString().padStart(2, '0')
        const currentYear = day.year()

        let item = {
          day: moment(`${day.date()}-${currentMonth}-${currentYear}`, 'DD-MM-YYYY').format('YYYY-MM-DD'),
          A: false,
          B: false,
          C: false,
          from: null,
          to: null,
        }
        temp.push(item)
      }
    } else {
      let day = moment(`${year}-${month.toString().padStart(2, '0')}-01`)

      for (let i = 0; i < totalDays; i++) {
        const currentMonth = (day.month() + 1).toString().padStart(2, '0')
        const currentYear = day.year()

        let item = {
          day: moment(`${day.date()}-${currentMonth}-${currentYear}`, 'DD-MM-YYYY').format('YYYY-MM-DD'),
          A: false,
          B: false,
          C: false,
          from: null,
          to: null,
        }
        temp.push(item)
        day = day.add(1, 'day')
      }
    }
    getHistoryShift(month, year, temp)

    setShiftData(temp)
    setDayInMonth(temp)
  }
  const getHistoryShift = (month, year, list) => {
    ShiftServices.getHistoryShift(month, year)
      .then(res => {
        if (res.success) {
          const { shifts, start, end } = res.data
          const startDate = moment(start)
          const endDate = moment(end)

          setDateString1(startDate.year())
          setDateString2(startDate.month() + 1)

          for (let i = 0; i < shifts.length; i++) {
            let item = shifts[i]
            const index = list.findIndex(
              shift => moment(shift.day, 'YYYY-MM-DD').date() === moment(item.day, 'YYYY-MM-DD').date()
            )

            if (index !== -1) {
              list[index].A = item.request_type === 1 ? true : false
              list[index].B = item.request_type === 2 ? true : false
              list[index].C = item.request_type === 3 ? true : false
              list[index].from = item.request_type === 4 ? item.time_from : null
              list[index].to = item.request_type === 4 ? item.time_to : null
            }

            if (moment(item.day).isBetween(startDate, endDate, null, '[]')) {
              setApplicated(true)
            }
          }

          const results = [...list].filter(l => {
            return moment(l.day).isBetween(startDate, endDate, null, '[]')
          })

          setShiftData(results)
          setDayInMonth(results)
          setCalendar(res.data.calendar)
        } else {
          Alert.alert(res.message)
        }
      })
      .catch(error => {
        Alert.alert(error.message)
      })
  }
  const nextMonth = () => {
    if (dateString2 < 12 && dateString2 >= 1) {
      getDayOfMonth(dateString1, dateString2 + 1)

      setDateString2(dateString2 + 1)
    } else {
      getDayOfMonth(dateString1 + 1, 1)

      setDateString2(1)
      setDateString1(dateString1 + 1)
    }
  }

  const prevMonth = () => {
    shiftData.splice(0, shiftData.length)
    if (dateString2 <= 12 && dateString2 > 1) {
      setDateString2(dateString2 - 1)
      getDayOfMonth(dateString1, dateString2 - 1)
    } else {
      setDateString2(12)
      setDateString1(dateString1 - 1)
      getDayOfMonth(dateString1 - 1, 12)
    }
  }

  const create = () => {
    setSubmitShiftData([])

    for (let i = 0; i < daysInMonth.length; i++) {
      const element = daysInMonth[i]
      if (element.A || element.B || element.C || (element.from != null && element.to != null)) {
        submitDataShift.push({
          day: element.day,
          request_type: element.A ? 1 : element.B ? 2 : element.C ? 3 : 4,
          time_from: element.from,
          time_to: element.to,
        })
      }
    }

    console.log(submitDataShift.length, daysInMonth.length)
    if (submitDataShift.length === daysInMonth.length) {
      setSubmitShiftData(submitDataShift)
      setIsOpenConfirm(true)
    } else {
      Alert.alert('入力されていない日付があります。')
    }
  }
  const submit = async () => {
    if (submitDataShift.length === 0) {
      setIsNoShift(true)

      setLoadingSubmit(false)
    }
    await ShiftServices.submitShift(submitDataShift)
      .then(res => {
        if (res.success) {
          setMessageSuccess(res.message)
          setLoadingSubmit(false)
          setSuccess(true)
        } else {
          console.log(res)
          setSuccess(false)
          setLoadingSubmit(false)
          Alert.alert('シフト提出に失敗しました。')
        }
      })
      .catch(error => {
        Alert.alert(error.message)
      })
  }
  const handleShiftA = item => {
    if (item.from != null) {
      return Alert.alert(t('cantCheck'))
    } else {
      setShiftData(prev => {
        const index = prev.findIndex(shift => shift.day === item.day)
        const arrayShift = [...prev]
        arrayShift[index].A = !arrayShift[index].A
        arrayShift[index].B = false
        arrayShift[index].C = false
        return arrayShift
      })
    }
  }

  const handleShiftB = item => {
    if (item.from != null) {
      return Alert.alert(t('cantCheck'))
    } else {
      setShiftData(prev => {
        const index = prev.findIndex(shift => shift.day === item.day)
        const arrayShift = [...prev]
        arrayShift[index].A = false
        arrayShift[index].B = !arrayShift[index].B
        arrayShift[index].C = false
        return arrayShift
      })
    }
  }

  const handleShiftC = item => {
    if (item.from != null) {
      return Alert.alert(t('cantCheck'))
    } else {
      setShiftData(prev => {
        const index = prev.findIndex(shift => shift.day === item.day)
        const arrayShift = [...prev]
        arrayShift[index].A = false
        arrayShift[index].B = false
        arrayShift[index].C = !arrayShift[index].C
        return arrayShift
      })
    }
  }

  const handleTimeFrom = date => {
    setShiftData(prev => {
      const index = prev.findIndex(shift => shift.day === openDateFrom)
      const arrayShift = [...prev]

      arrayShift[index].from = moment(date.toISOString()).format('HH:mm')

      return arrayShift
    })
  }
  const handleTimeTo = date => {
    setShiftData(prev => {
      const index = prev.findIndex(shift => shift.day === openDateTo)
      const arrayShift = [...prev]

      arrayShift[index].to = moment(date.toISOString()).format('HH:mm')

      return arrayShift
    })
  }
  const handleDeleteTimeFrom = () => {
    setShiftData(prev => {
      const index = prev.findIndex(shift => shift.day === openDateFrom)
      const arrayShift = [...prev]

      arrayShift[index].from = null

      return arrayShift
    })
  }
  const handleDeleteTimeTo = () => {
    setShiftData(prev => {
      const index = prev.findIndex(shift => shift.day === openDateTo)
      const arrayShift = [...prev]
      arrayShift[index].to = null
      return arrayShift
    })
  }
  return (
    <View style={[Layout.fill, BackgroundColors.white]}>
      <Header isShowBack title={t('shiftSubmission')} rightIcon iconName={Images.shiftManagement} />
      <View style={Layout.fill}>
        <ScrollView showsVerticalScrollIndicator={false}>
          <View
            style={[BackgroundColors.blue, Layout.center, Gutters.regularPadding, Layout.row, BorderColors.greyBoder2]}
          >
            <TouchableOpacity
              onPress={() => {
                setCount(count - 1)
                prevMonth()
              }}
              style={{ display: 'none' }}
            >
              <View style={[Gutters.smallHPadding, Layout.center]}>
                <Icon name={'left'} size={20} color={Colors.white} />
              </View>
            </TouchableOpacity>
            <Text allowFontScaling={false} style={[Fonts.textRegular, Fonts.textWhite, Fonts.textBold]}>
              {dateString1}
            </Text>
            <Text allowFontScaling={false} style={[Fonts.textTiny, Fonts.textWhite, Fonts.textBold, { top: 3 }]}>
              {'年 '}
            </Text>
            <Text allowFontScaling={false} style={[Fonts.textRegular, Fonts.textWhite, Fonts.textBold]}>
              {dateString2}
            </Text>
            <Text allowFontScaling={false} style={[Fonts.textTiny, Fonts.textWhite, Fonts.textBold, { top: 3 }]}>
              {'月'}
            </Text>
            <TouchableOpacity
              onPress={() => {
                setCount(count + 1)
                nextMonth()
              }}
              style={{ display: 'none' }}
            >
              <View style={[Gutters.smallHPadding, Layout.center]}>
                <Icon name={'right'} size={20} color={Colors.white} />
              </View>
            </TouchableOpacity>
          </View>
          {shiftData.map((item, index) => (
            <View key={index} style={[styles.border]}>
              <View style={Layout.row}>
                <View
                  style={[Layout.center, Gutters.smallHPadding, { borderRightWidth: 2, borderRightColor: Colors.grey }]}
                >
                  <Text
                    allowFontScaling={false}
                    style={[
                      Fonts.textSmall,
                      Fonts.textBase,
                      {
                        color:
                          moment(item.day, 'YYYY-MM-DD').format('dd') === '日'
                            ? Colors.red3
                            : moment(item.day, 'YYYY-MM-DD').format('dd') === '土'
                            ? Colors.blue
                            : Colors.text,
                      },
                    ]}
                  >
                    {moment(item.day).date()}
                  </Text>
                  <Text
                    allowFontScaling={false}
                    style={[
                      Fonts.textSmall,
                      Fonts.textBase,
                      {
                        color:
                          moment(item.day, 'YYYY-MM-DD').day() === 0
                            ? Colors.red3
                            : moment(item.day, 'YYYY-MM-DD').day() === 6
                            ? Colors.blue
                            : Colors.text,
                      },
                    ]}
                  >
                    {' (' + moment(item.day, 'YYYY-MM-DD').format('dd') + ') '}
                  </Text>
                </View>
                <View style={[Layout.fill]}>
                  <ScrollView horizontal={true} showsHorizontalScrollIndicator={false}>
                    <View style={[Layout.row, Gutters.smallMargin]}>
                      <View style={[Layout.colCenter, Gutters.tinyHMargin]}>
                        <Text
                          allowFontScaling={false}
                          numberOfLines={1}
                          style={[Fonts.textBase, Gutters.tinyBMargin, { fontSize: 9 }]}
                        >
                          {t('takeARest')}
                        </Text>
                        <CheckBox
                          value={item.A}
                          disabled={
                            applicated ||
                            moment(`${dateString1}-${dateString2 < 10 ? '0' + dateString2 : dateString2}`, 'YYYY-MM') <
                              moment(
                                `${moment().year()}- 
                                   ${moment().month() + 1 < 10 ? '0' + (moment().month() + 1) : moment().month() + 1}`,
                                'YYYY-MM'
                              ) ||
                            item.from != null ||
                            item.to != null
                              ? true
                              : false
                          }
                          onValueChange={() => handleShiftA(item)}
                          tintColors={{ true: Colors.blue }}
                          boxType={'square'}
                          onTintColor={Colors.blue}
                          onCheckColor={Colors.blue}
                        />
                      </View>
                      <View style={[Layout.colCenter, Gutters.tinyHMargin]}>
                        <Text
                          allowFontScaling={false}
                          numberOfLines={1}
                          style={[Fonts.textBase, Gutters.tinyBMargin, { fontSize: 9 }]}
                        >
                          {t('allDay')}
                        </Text>
                        <CheckBox
                          value={item.B}
                          disabled={
                            applicated ||
                            moment(`${dateString1}-${dateString2 < 10 ? '0' + dateString2 : dateString2}`, 'YYYY-MM') <
                              moment(
                                `${moment().year()}- 
                                   ${moment().month() + 1 < 10 ? '0' + (moment().month() + 1) : moment().month() + 1}`,
                                'YYYY-MM'
                              ) ||
                            item.from != null ||
                            item.to != null
                              ? true
                              : false
                          }
                          boxType={'square'}
                          onValueChange={() => handleShiftB(item)}
                          tintColors={{ true: Colors.blue }}
                          onTintColor={Colors.blue}
                          onCheckColor={Colors.blue}
                        />
                      </View>
                      <View style={[Layout.colCenter, Gutters.tinyHMargin]}>
                        <Text
                          allowFontScaling={false}
                          numberOfLines={1}
                          style={[Fonts.textBase, Gutters.tinyBMargin, { fontSize: 9 }]}
                        >
                          {t('consultation')}
                        </Text>
                        <CheckBox
                          value={item.C}
                          disabled={
                            applicated ||
                            moment(`${dateString1}-${dateString2 < 10 ? '0' + dateString2 : dateString2}`, 'YYYY-MM') <
                              moment(
                                `${moment().year()}- 
                                   ${moment().month() + 1 < 10 ? '0' + (moment().month() + 1) : moment().month() + 1}`,
                                'YYYY-MM'
                              ) ||
                            item.from != null ||
                            item.to != null
                              ? true
                              : false
                          }
                          onValueChange={() => handleShiftC(item)}
                          tintColors={{ true: Colors.blue }}
                          boxType={'square'}
                          onTintColor={Colors.blue}
                          onCheckColor={Colors.blue}
                        />
                      </View>
                      <View style={[Layout.col, Gutters.tinyHMargin]}>
                        <Text
                          allowFontScaling={false}
                          numberOfLines={1}
                          style={[Fonts.textBase, Gutters.tinyBMargin, { fontSize: 9 }]}
                        >
                          {t('desiredTime')}
                        </Text>

                        <TouchableOpacity
                          disabled={
                            applicated ||
                            moment(`${dateString1}-${dateString2 < 10 ? '0' + dateString2 : dateString2}`, 'YYYY-MM') <
                              moment(
                                `${moment().year()}- 
                                   ${moment().month() + 1 < 10 ? '0' + (moment().month() + 1) : moment().month() + 1}`,
                                'YYYY-MM'
                              ) ||
                            item.A ||
                            item.B ||
                            item.C
                              ? true
                              : false
                          }
                          onPress={() => {
                            if (item.A || item.B || item.C) {
                              return Alert.alert(t('cantSelectTime'))
                            }
                            setOpenDateFrom(item.day)
                          }}
                        >
                          <View
                            style={[
                              Layout.row,
                              Common.smallBorderRadius,
                              BorderColors.greyBoder2,
                              item.A || item.B || item.C ? BackgroundColors.grey : null,
                              { width: width * 0.2 },
                            ]}
                          >
                            <View style={[Layout.center, { width: width * 0.12 }]}>
                              <Text allowFontScaling={false} style={[Fonts.textSmall, Fonts.textBase]}>
                                {item.from}
                              </Text>
                            </View>

                            <MaterialIcons name="access-time" size={25} color={Colors.blue} />
                          </View>
                        </TouchableOpacity>
                      </View>
                      <DatePicker
                        title={t('selectTime')}
                        cancelText={t('cancel')}
                        confirmText={t('confirm')}
                        modal
                        open={openDateFrom === item.day}
                        date={time}
                        textColor={Colors.grey2}
                        locale="ja-JP"
                        androidVariant="iosClone"
                        minuteInterval={15}
                        minimumDate={calendarMinTime(item.day)}
                        maximumDate={calendarMaxTime(item.day)}
                        onConfirm={date => {
                          handleTimeFrom(date)
                          setOpenDateFrom(null)
                        }}
                        onCancel={date => {
                          setOpenDateFrom(null)
                          handleDeleteTimeFrom(date)
                        }}
                        mode={'time'}
                      />
                      <View style={[Layout.col, Gutters.tinyHMargin]}>
                        <Text
                          allowFontScaling={false}
                          numberOfLines={1}
                          style={[Fonts.textBase, Gutters.tinyBMargin, { fontSize: 9 }]}
                        >
                          {' '}
                        </Text>
                        <View style={[BackgroundColors.grey, { top: 12, height: 3 }]}>
                          <Text
                            allowFontScaling={false}
                            numberOfLines={1}
                            style={[Fonts.textBase, Gutters.tinyBMargin, { fontSize: 9 }]}
                          >
                            {' '}
                          </Text>
                          <Text allowFontScaling={false} numberOfLines={1} style={[Fonts.textBase, { fontSize: 9 }]}>
                            {t('---')}
                          </Text>
                        </View>
                      </View>
                      <View style={[Layout.col, Gutters.tinyHMargin]}>
                        <Text
                          allowFontScaling={false}
                          numberOfLines={1}
                          style={[Fonts.textBase, Gutters.tinyBMargin, { fontSize: 9 }]}
                        >
                          {' '}
                        </Text>
                        <TouchableOpacity
                          disabled={
                            applicated ||
                            moment(`${dateString1}-${dateString2 < 10 ? '0' + dateString2 : dateString2}`, 'YYYY-MM') <
                              moment(
                                `${moment().year()}- 
                                   ${moment().month() + 1 < 10 ? '0' + (moment().month() + 1) : moment().month() + 1}`,
                                'YYYY-MM'
                              ) ||
                            item.A ||
                            item.B ||
                            item.C
                              ? true
                              : false
                          }
                          onPress={() => {
                            if (item.A || item.B || item.C) {
                              return Alert.alert(t('cantSelectTime'))
                            }
                            setOpenDateTo(item.day)
                          }}
                        >
                          <View
                            style={[
                              Layout.row,
                              Common.smallBorderRadius,
                              BorderColors.greyBoder2,
                              item.A || item.B || item.C ? BackgroundColors.grey : null,
                              { width: width * 0.2 },
                            ]}
                          >
                            <View style={[Layout.center, { width: width * 0.12 }]}>
                              <Text allowFontScaling={false} style={[Fonts.textSmall, Fonts.textBase]}>
                                {item.to}
                              </Text>
                            </View>
                            <MaterialIcons name="access-time" size={25} color={Colors.blue} />
                          </View>
                        </TouchableOpacity>
                        <DatePicker
                          title={t('selectTime')}
                          cancelText={t('cancel')}
                          confirmText={t('confirm')}
                          modal
                          open={openDateTo === item.day}
                          date={time}
                          textColor={Colors.grey2}
                          locale="ja-JP"
                          androidVariant="iosClone"
                          minuteInterval={15}
                          minimumDate={calendarMinTime(item.day)}
                          maximumDate={calendarMaxTime(item.day)}
                          onConfirm={date => {
                            handleTimeTo(date)
                            setOpenDateTo(null)
                          }}
                          onCancel={date => {
                            setOpenDateTo(null)
                            handleDeleteTimeTo(date)
                          }}
                          mode={'time'}
                        />
                      </View>
                    </View>
                  </ScrollView>
                </View>
              </View>
            </View>
          ))}
        </ScrollView>

        {applicated && (
          <TouchableOpacity style={Layout.fullWidth}>
            <View
              style={[
                Common.button.base,
                Gutters.regularVMargin,
                Gutters.largeHMargin,
                { backgroundColor: Colors.grey },
              ]}
            >
              <Text allowFontScaling={false} style={[Fonts.textRegular, Fonts.textWhite]}>
                シフト提出済み
              </Text>
            </View>
          </TouchableOpacity>
        )}

        {moment(`${dateString1}-${dateString2 < 10 ? '0' + dateString2 : dateString2}`, 'YYYY-MM') >=
          moment(
            `${moment().year()}- 
                                   ${moment().month() + 1 < 10 ? '0' + (moment().month() + 1) : moment().month() + 1}`,
            'YYYY-MM'
          ) &&
        shiftData.length !== 0 &&
        !applicated ? (
          <TouchableOpacity
            style={Layout.fullWidth}
            onPress={() => {
              create()
            }}
          >
            <View
              style={[
                Common.button.base,
                Gutters.regularVMargin,
                Gutters.largeHMargin,
                { backgroundColor: Colors.yellow },
              ]}
            >
              <Text allowFontScaling={false} style={[Fonts.textRegular, Fonts.textWhite]}>
                シフトを提出する
              </Text>
            </View>
          </TouchableOpacity>
        ) : null}
      </View>
      <Footer />
      {loadingSubmit && <LoadingView />}

      <BaseModal
        isNotification
        isOpen={isNoShift}
        message={t('noShift')}
        onSave={() => {
          setIsNoShift(false)
        }}
      />
      <BaseModal
        isNotification
        isOpen={isSuccess}
        message={t(`${messageSuccess}`)}
        onSave={() => {
          setSuccess(false)
          navigation.goBack()
        }}
      />

      <BaseModal
        // isNotification
        isOpen={isOpenConfirm}
        message={t('doYouWantToSubmitShifts')}
        onSave={() => {
          setIsOpenConfirm(false)
          setLoadingSubmit(true)
          submit()
        }}
        onCancel={() => {
          setIsOpenConfirm(false)
        }}
      />
    </View>
  )
}

export default CreateShiftContainer
