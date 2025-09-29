import React, { useState, useEffect, useCallback } from 'react'
import { Header, RenderPanel, RenderUnderLine, RenderContainer, Footer } from '@/Components'
import { View, Text, ActivityIndicator, ScrollView } from 'react-native'
import { Table, TableWrapper, Col, Row } from 'react-native-table-component'
import SelectDropdown from 'react-native-select-dropdown'
import FontAwesome from 'react-native-vector-icons/FontAwesome'
import { useTheme } from '@/Theme'
import { useTranslation } from 'react-i18next'
import { ShiftServices } from '@/Services/ShiftServices'
import { Config } from '@/Config'

const values = ['S', 'A', 'B', 'C', 'D']
const KPIDetailContainer = ({ route }) => {
  const { t } = useTranslation()
  const { Common, BorderColors, BackgroundColors, Fonts, Gutters, Colors, Layout, Images } = useTheme()
  const [data, setData] = useState({})
  const [loading, setLoading] = useState(true)

  var date = new Date()
  const [curDate, setCurDate] = useState(date.getFullYear() + '年' + (date.getMonth() + 1) + '月')
  const [dateCandidates, setDataCondiates] = useState([])

  useEffect(() => {
    if (route.params?.kpi) {
      setLoading(true)
      let year = curDate.slice(0, 4)
      let month = curDate.slice(curDate.indexOf('年') + 1, curDate.length - 1)
      ShiftServices.getKPIDetailWithDate(route.params?.kpi.id, month, year)
        .then(res => {
          if (res.success) {
            let element = res.data

            let table1 = []
            let table2 = []
            let table3 = []
            let table4 = []
            let table5 = []
            let table6 = [...element.chart]

            const kpiItems = element.kpi_items.filter(item => item.type !== 0)

            for (let j = 0; j < kpiItems.length; j++) {
              if (element.checked === false) {
                table1.push(kpiItems[j].name)
                table2.push('-')
                table3.push('-')
                table4.push('-')
                table5.push('-')
              } else if (kpiItems[j].type === 2) {
                table1.push(kpiItems[j].name)
                table2.push(kpiItems[j].target === null ? '-' : `${parseFloat(kpiItems[j].target).toFixed(2)}`)
                table3.push(kpiItems[j].value === null ? '-' : `${parseFloat(kpiItems[j].value).toFixed(2)}`)
                table4.push(
                  `${kpiItems[j]?.target && kpiItems[j]?.value ? Math.round((kpiItems[j]?.value / kpiItems[j].target) * 100) + '%' : '-'}`
                )
                table5.push(
                  kpiItems[j]?.mark !== null ? `${values[kpiItems[j]?.mark]}(${kpiItems[j]?.finalMark})` : '-'
                )
              } else {
                table1.push(kpiItems[j].name)
                table2.push(kpiItems[j].target === null ? '-' : `${parseFloat(kpiItems[j].target).toFixed(2)}`)
                table3.push(kpiItems[j].value === null ? '-' : `${parseFloat(kpiItems[j].value).toFixed(2)}`)
                table4.push(
                  `${kpiItems[j]?.target && kpiItems[j]?.value ? Math.round((kpiItems[j]?.value / kpiItems[j].target) * 100) + '%' : '-'}`
                )
                table5.push(
                  kpiItems[j]?.mark !== null ? `${values[kpiItems[j]?.mark]}(${kpiItems[j]?.finalMark})` : '-'
                )
              }
            }

            setData({
              store_name: element.store.store_name,
              image_path: Config.IMAGE_URL + element.brand_logo,
              seat1: null,
              checked: element.checked,
              seat2: element.store.seats,
              total_point: element.checked ? element.total_point : '-',
              A: table1,
              B: table2,
              C: table3,
              D: table4,
              E: table5,
              F: table6,
              avg: element.avg,
              avg_name: element.avg_name,
              cur_avg: element.cur_avg,
              cur_avg_name: element.cur_avg_name,
            })

            let tmpDateCandidates = [];

            for (let year = 2020; year <= element.limit_year; year++) {
              const startMonth = 0
              const endMonth = year === element.limit_year ? element.limit_month : 11

              for (let month = startMonth; month <= endMonth; month++) {
                const newDate = new Date(year, month, 1)
                tmpDateCandidates.push(newDate.getFullYear() + '年' + (newDate.getMonth() + 1) + '月')
              }
            }

            setDataCondiates(tmpDateCandidates)

            setLoading(false)
          }
        })
        .catch(e => {
          console.warn(e, 'kpi error')
          setLoading(false)
        })
    }
  }, [route.params, curDate])

  return (
    <View style={[Layout.fill, BackgroundColors.white]}>
      <Header title={t('shopData1')} isShowBack rightIcon iconName={Images.affiliation} />
      <ScrollView style={[Layout.fill]}>
        <View style={[Layout.fill, BackgroundColors.white, Gutters.smallHPadding]}>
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
              <RenderUnderLine text="currentKPIprogress" color={Colors.blue} image={Images.affiliation} />
              <RenderContainer
                textTitle="currentKPIrank"
                textData={data.avg_name + ' '}
                textPoint=""
                color={Colors.yellow}
              />
              <RenderUnderLine text="KPIdetailhistory" color={Colors.blue} image={null} />
              <View style={[Gutters.smallMargin, Gutters.smallHPadding]}>
                <SelectDropdown
                  allowFontScaling={false}
                  data={dateCandidates}
                  onSelect={selectedItem => {
                    setCurDate(selectedItem)
                  }}
                  defaultButtonText={curDate}
                  defaultValue={curDate}
                  renderCustomizedRowChild={(item, index) => {
                    return (
                        item === curDate ? (
                          <View style={{ flexDirection: "row", backgroundColor: Colors.blue, height: 50, alignItems: "center" }}>
                            <Text style={{ 
                              textAlign: 'left',
                              fontSize: 14,
                              color: Colors.text,
                              paddingHorizontal: 10,
                              }}>{ item }</Text>
                          </View>
                        ) : (
                          <View style={{ flexDirection: "row"}}>
                            <Text style={{ 
                              textAlign: 'left',
                              fontSize: 14,
                              color: Colors.text,
                              paddingHorizontal: 10,
                              }}>{ item }</Text>
                            </View>
                        )
                      
                    );
                  }}
                  buttonTextAfterSelection={() => {
                    return curDate
                  }}
                  rowTextForSelection={(item) => {
                    return item
                  }}
                  buttonStyle={{
                    ...BackgroundColors.white,
                    ...BorderColors.greyBoder2,
                    // ...Common.smallBorderRadius,
                    ...{
                      borderRadius: 0,
                      width: 150,
                      color: Colors.text,
                      textAlign: 'center',
                    },
                  }}
                  buttonTextStyle={{
                    ...Fonts.textSmall,
                    // opacity: 0.6,
                    ...Fonts.textLeft,
                    ...Fonts.textBase,
                  }}
                  renderDropdownIcon={isOpened => {
                    return <FontAwesome name={isOpened ? 'caret-up' : 'caret-down'} color={Colors.grey2} size={18} />
                  }}
                  dropdownIconPosition={'right'}
                  dropdownStyle={{
                    ...BackgroundColors.white,
                    ...{ borderRadius: 0 },
                  }}
                  rowStyle={{
                    // ...BorderColors.greyBorderBottom2,
                    ...{padding: 0, margin: 0},
                  }}
                  rowTextStyle={{ ...Fonts.textSmall, ...Fonts.textLeft, ...{padding: 0, margin: 0} }}
                />
              </View>
              <RenderContainer
                textTitle={curDate + t('KPIrank')}
                textData={data.cur_avg_name + ' '}
                textPoint=""
                color={Colors.yellow}
                radius="0"
              />
              <View style={[Gutters.smallHMargin, BorderColors.greyBoder2, { borderRadius: 9, overflow: 'hidden' }]}>
                <ScrollView horizontal={false}>
                  <View style={{ flexDirection: 'column' }}>
                    <Table style={Layout.row} borderStyle={BorderColors.greyBoder1}>
                      <TableWrapper style={[{ backgroundColor: '#F2F2F2' }, { flex: 4 }]}>
                        <Col
                          allowFontScaling={false}
                          data={[t('item')]}
                          textStyle={[Fonts.textCenter, Fonts.textSmall]}
                        />
                      </TableWrapper>
                      <TableWrapper style={[Layout.column, { flex: 6 }]}>
                        <TableWrapper style={Layout.column}>
                          <Row
                            allowFontScaling={false}
                            numberOfLines={1}
                            style={{ backgroundColor: '#6fcfeb' }}
                            data={[curDate]}
                            textStyle={[Fonts.textCenter, Fonts.textSmall, { padding: 2 }]}
                          />
                          <Row
                            allowFontScaling={false}
                            numberOfLines={1}
                            style={{ backgroundColor: '#6fcfeb' }}
                            data={['目標', '実績', '達成率']}
                            textStyle={[Fonts.textCenter, Fonts.textSmall, Gutters.tinyVPadding]}
                            flexArr={[2, 2, 2]}
                          />
                        </TableWrapper>
                      </TableWrapper>
                    </Table>

                    <Table style={{ flexDirection: 'row' }} borderStyle={{ borderWidth: 1, borderColor: Colors.grey }}>
                      <TableWrapper style={[{ backgroundColor: '#F2F2F2' }, { flexDirection: 'column' }, { flex: 4 }]}>
                        <Col
                          allowFontScaling={false}
                          numberOfLines={1}
                          data={data.A}
                          heightArr={(data.A || []).map(() => 44)}
                          textStyle={[Fonts.textCenter, Fonts.textTiny]}
                        />
                      </TableWrapper>
                      <TableWrapper style={[{ backgroundColor: '#F2F2F2' }, { flexDirection: 'row' }, { flex: 6 }]}>
                        <Col
                          allowFontScaling={false}
                          numberOfLines={1}
                          data={data.B}
                          flex={2}
                          heightArr={(data.B || []).map(() => 44)}
                          textStyle={[Fonts.textCenter, { flexDirection: 'column' }, Fonts.textTiny]}
                        />
                        <Col
                          allowFontScaling={false}
                          numberOfLines={1}
                          data={data.C}
                          flex={2}
                          heightArr={(data.C || []).map(() => 44)}
                          textStyle={[Fonts.textCenter, { flexDirection: 'column' }, Fonts.textTiny]}
                        />
                        <Col
                          allowFontScaling={false}
                          numberOfLines={1}
                          data={data.D}
                          flex={2}
                          heightArr={(data.D || []).map(() => 44)}
                          textStyle={[Fonts.textCenter, { flexDirection: 'column' }, Fonts.textTiny]}
                        />
                      </TableWrapper>
                    </Table>
                  </View>
                </ScrollView>
              </View>
            </View>
          )}
        </View>
      </ScrollView>
      <Footer />
    </View>
  )
}

export default KPIDetailContainer
