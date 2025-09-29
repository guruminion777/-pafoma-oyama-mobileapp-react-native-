import React, { useState, useEffect } from 'react'
import ScreenName from '@/Navigators/Navigators'
import { Header, RenderPanel, RenderUnderLine, RenderContainer, Footer } from '@/Components'
import { Text, View, ScrollView, Dimensions, TouchableOpacity, Alert, ActivityIndicator } from 'react-native'
import { Table, TableWrapper, Row, Rows, Col } from 'react-native-table-component'
import { useTheme } from '@/Theme'
import Moment from 'moment'
import { useNavigation } from '@react-navigation/native'
import { useTranslation } from 'react-i18next'
import { ShiftServices } from '@/Services/ShiftServices'
import { Config } from '@/Config'
const { width } = Dimensions.get('window')

const QSCContainer = ({ route }) => {
  const { t } = useTranslation()
  const navigation = useNavigation()
  const { Common, Fonts, Gutters, Colors, BorderColors, BackgroundColors, Layout, Images } = useTheme()

  const [data, setData] = useState({})
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    if (route.params?.storeId) {
      setLoading(true)

      const storeId = route.params?.storeId

      ShiftServices.getQSCDetail(storeId)
        .then(res => {
          if (res.success) {
            let element = res.data

            // let table1 = []
            // let table2 = []
            // let names = Object.values(element.largeItem).map(item => item.name)
            // for (let j = 0; j < element?.evaluation_reports?.before_latest?.evaluations.length; j++) {
            //   let elementTable1 = element.evaluation_reports?.before_latest?.evaluations[j]

            //   table1.push([`${elementTable1.point ?? 0}`, `${elementTable1.percent ?? 0}%`])
            // }

            // for (let k = 0; k < element?.evaluation_reports?.latest?.evaluations.length; k++) {
            //   let elementTable2 = element?.evaluation_reports?.latest.evaluations[k]

            //   table2.push([`${elementTable2.point ?? 0}`, `${elementTable2.percent ?? 0}%`])
            // }
            let item = {
              id: element?.store.id,
              // names: names,
              store_name: element?.store.store_name,
              image_path: Config.IMAGE_URL + element?.brand_logo,
              time: element?.time,
              seat1: null,
              seat2: element.store.seats,
              rank: `${element?.evaluation_reports?.latest?.summary.rank}`,
              // tableDataThisTime1: table1,
              tableDataThisTime2: [
                [
                  `${element?.evaluation_reports?.before_latest?.summary.point ?? 0}`,
                  `${element?.evaluation_reports?.before_latest?.summary.percent ?? 'ー'}${element?.evaluation_reports?.before_latest?.summary.percent ? '%' : ''}`,
                ],
              ],
              tableDataThisTime3: [[`${element?.evaluation_reports?.before_latest?.summary.rank ?? 'データなし'}`]],
              // tableDataCurrentTime1: table2,
              tableDataCurrentTime2: [
                [
                  `${element?.evaluation_reports?.latest?.summary.point ?? 0}`,
                  `${element?.evaluation_reports?.latest?.summary.percent ?? 'ー'}${element?.evaluation_reports?.latest?.summary.percent ? '%' : ''}`,
                ],
              ],
              tableDataCurrentTime3: [[`${element?.evaluation_reports?.latest?.summary?.rank ?? 'データなし'}`]],
              beforeQscCheckId: element?.evaluation_reports?.before_latest?.qsc_check_id,
              latestQscCheckId: element?.evaluation_reports?.latest?.qsc_check_id,
            }
            setData(item)
          }
        })
        .catch(error => {
          setLoading(false)
          setTimeout(() => {
            Alert.alert(error.message)
          }, 500)
        })
        .finally(() => {
          setLoading(false)
        })
    }
  }, [route.params])

  return (
    <View style={[Layout.fill, BackgroundColors.white]}>
      <Header title={t('shopData1')} isShowBack rightIcon iconName={Images.affiliation} />
      <ScrollView showsVerticalScrollIndicator={false}>
        {loading ? (
          <ActivityIndicator size="large" color={Colors.grey1} />
        ) : (
          <View
            style={[
              BorderColors.greyBoder2,
              Gutters.smallMargin,
              Gutters.smallBPadding,
              Common.smallBorderRadius,
              BackgroundColors.grey4,
            ]}>
            <RenderPanel textTitle={data.store_name} seat1={data.seat1} image={data.image_path} />
            <RenderUnderLine text="QSCresults" color={Colors.blue} image={Images.affiliation} />
            <RenderContainer
              textTitle={data.time ? Moment(data.time).format('Y.MM.DD') : 'データなし'}
              textData={data.tableDataCurrentTime2[0][1]}
              color={Colors.blue}
            />
            <View style={[Gutters.smallHMargin, BorderColors.greyBoder2, { borderRadius: 9, overflow: 'hidden' }]}>
              <Table style={Layout.row} borderStyle={BorderColors.greyBoder1}>
                <TableWrapper style={[BackgroundColors.green, { flex: 1.3 }]}>
                  <Col allowFontScaling={false} data={[t('item')]} textStyle={[Fonts.textCenter, Fonts.textSmall]} />
                </TableWrapper>
                <TableWrapper style={[Layout.column, { flex: 2 }]}>
                  <TableWrapper style={Layout.column}>
                    <Row
                      allowFontScaling={false}
                      numberOfLines={1}
                      style={BackgroundColors.blue}
                      data={[t('lastTime')]}
                      textStyle={[Fonts.textCenter, Fonts.textSmall, { padding: 2 }]}
                    />
                    <Row
                      allowFontScaling={false}
                      numberOfLines={1}
                      style={BackgroundColors.blue}
                      data={[t('score'), t('rate1')]}
                      textStyle={[Fonts.textCenter, Fonts.textSmall, Gutters.tinyVPadding]}
                    />
                  </TableWrapper>
                </TableWrapper>
                <TableWrapper style={{ flexDirection: 'column', flex: 2 }}>
                  <TableWrapper style={{ flexDirection: 'column' }}>
                    <Row
                      allowFontScaling={false}
                      numberOfLines={1}
                      style={BackgroundColors.yellow}
                      data={[t('currentTime')]}
                      textStyle={[Fonts.textCenter, Fonts.textSmall, { padding: 2 }]}
                    />
                    <Row
                      allowFontScaling={false}
                      numberOfLines={1}
                      style={BackgroundColors.yellow}
                      data={[t('score'), t('rate1')]}
                      textStyle={[Fonts.textCenter, Fonts.textSmall, Gutters.tinyVPadding]}
                    />
                  </TableWrapper>
                </TableWrapper>
              </Table>
              <Table style={{ flexDirection: 'row' }} borderStyle={{ borderWidth: 1, borderColor: Colors.grey }}>
                <TableWrapper style={[BackgroundColors.green, { flex: 1.3 }]}>
                  <Col
                    allowFontScaling={false}
                    numberOfLines={1}
                    data={[...'', t('total'), t('rank')]}
                    textStyle={[Fonts.textCenter, Fonts.textSmall]}
                  />
                </TableWrapper>
                <TableWrapper style={[Layout.column, { flex: 2 }]}>
                  <TableWrapper style={Layout.column}>
                    {/* <Rows
                      allowFontScaling={false}
                      numberOfLines={1}
                      data={data.tableDataThisTime1}
                      style={BackgroundColors.whiteblue}
                      textStyle={[Fonts.textCenter, Fonts.textSmall, Gutters.smallVPadding]}
                    /> */}
                    <Rows
                      allowFontScaling={false}
                      numberOfLines={1}
                      data={data.tableDataThisTime2}
                      style={BackgroundColors.blue}
                      textStyle={[Fonts.textCenter, Fonts.textSmall, Gutters.smallVPadding]}
                    />
                    <Rows
                      allowFontScaling={false}
                      numberOfLines={1}
                      data={data.tableDataThisTime3}
                      style={BackgroundColors.blue}
                      textStyle={[Fonts.textCenter, Fonts.textBold, Fonts.textSmall, Gutters.smallVPadding]}
                    />
                  </TableWrapper>
                </TableWrapper>
                <TableWrapper style={{ flexDirection: 'column', flex: 2 }}>
                  <TableWrapper style={{ flexDirection: 'column' }}>
                    {/* <Rows
                      allowFontScaling={false}
                      numberOfLines={1}
                      data={data.tableDataCurrentTime1}
                      style={BackgroundColors.whiteblue}
                      textStyle={[Fonts.textCenter, Fonts.textSmall, Gutters.smallVPadding]}
                    /> */}
                    <Rows
                      allowFontScaling={false}
                      numberOfLines={1}
                      data={data.tableDataCurrentTime2}
                      style={BackgroundColors.yellow}
                      textStyle={[Fonts.textCenter, Fonts.textSmall, Gutters.smallVPadding]}
                    />
                    <Rows
                      allowFontScaling={false}
                      numberOfLines={1}
                      data={data.tableDataCurrentTime3}
                      style={BackgroundColors.yellow}
                      textStyle={[Fonts.textCenter, Fonts.textBold, Fonts.textSmall, Gutters.smallVPadding]}
                    />
                  </TableWrapper>
                </TableWrapper>
              </Table>
            </View>
            <View style={[Gutters.smallHMargin, { borderRadius: 0, overflow: 'hidden' }]}>
              <View style={[Layout.row]}>
                <View style={{ flex: 1.3 }} />
                {data.tableDataThisTime2[0][0] != 0 ? (
                  <TouchableOpacity
                  onPress={() =>
                    navigation.navigate(ScreenName.DETAIL1, {
                      storeId: data.id,
                      before: true,
                      qscCheckId: data.beforeQscCheckId,
                    })
                  }
                  style={[Layout.center, { flex: 2 }, Gutters.regularVMargin]}>
                  <View
                    style={[
                      Layout.center,
                      Gutters.smallVPadding,
                      BorderColors.greyBoder2,
                      Common.smallBorderRadius,
                      BackgroundColors.blue,
                      { width: width * 0.32 },
                    ]}>
                    <Text allowFontScaling={false} style={[Fonts.textWhite, Fonts.textBold]}>
                      {t('seeDetailsBefore')}
                    </Text>
                  </View>
                </TouchableOpacity>
                ) : (
                  <View
                  style={[Layout.center, { flex: 2 }, Gutters.regularVMargin]}>
                  <View
                    style={[
                      Layout.center,
                      Gutters.smallVPadding,
                      BorderColors.greyBoder2,
                      Common.smallBorderRadius,
                      BackgroundColors.grey,
                      { width: width * 0.32 },
                    ]}>
                    <Text allowFontScaling={false} style={[Fonts.textWhite, Fonts.textBold]}>
                      {t('seeDetailsBefore')}
                    </Text>   
                  </View>
                </View>
                )}
                {data.tableDataCurrentTime2[0][0] != 0 ? (
                  <TouchableOpacity
                  onPress={() =>
                    navigation.navigate(ScreenName.DETAIL1, {
                      storeId: data.id,
                      before: false,
                      qscCheckId: data.latestQscCheckId,
                    })
                  }
                  style={[Layout.center, { flex: 2 }, Gutters.regularVMargin]}>
                  <View
                    style={[
                      Layout.center,
                      Gutters.smallVPadding,
                      BorderColors.greyBoder2,
                      Common.smallBorderRadius,
                      BackgroundColors.yellow,
                      { width: width * 0.32 },
                    ]}>
                    <Text allowFontScaling={false} style={[Fonts.textWhite, Fonts.textBold]}>
                      {t('seeDetailsAfter')}
                    </Text>
                  </View>
                </TouchableOpacity>
                ) : (
                  <View
                  style={[Layout.center, { flex: 2 }, Gutters.regularVMargin]}>
                  <View
                    style={[
                      Layout.center,
                      Gutters.smallVPadding,
                      BorderColors.greyBoder2,
                      Common.smallBorderRadius,
                      BackgroundColors.grey,
                      { width: width * 0.32 },
                    ]}>
                    <Text allowFontScaling={false} style={[Fonts.textWhite, Fonts.textBold]}>
                      {t('seeDetailsAfter')}
                    </Text>
                  </View>
                </View>
                )}
                
              </View>
            </View>
          </View>
        )}
      </ScrollView>
      <Footer />
    </View>
  )
}

export default QSCContainer
