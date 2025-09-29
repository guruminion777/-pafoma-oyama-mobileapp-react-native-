import React, { useState, useEffect, useCallback } from 'react'
import ScreenName from '@/Navigators/Navigators'
import { Search, Footer } from '@/Components'
import { Text, View, ScrollView, Dimensions, TouchableOpacity, Alert, ActivityIndicator, AppState } from 'react-native'
import { Table, TableWrapper, Row, Cell } from 'react-native-table-component'
import { useTheme } from '@/Theme'
import Moment from 'moment'
import { useNavigation } from '@react-navigation/native'
import { useTranslation } from 'react-i18next'
import { ShiftServices } from '@/Services/ShiftServices'
const { width } = Dimensions.get('window')

const QSCContainer = () => {
  const { t } = useTranslation()
  const navigation = useNavigation()
  const { Common, Fonts, Gutters, Colors, BorderColors, BackgroundColors, Layout, Images } = useTheme()
  useEffect(() => {
    getQSC()
  }, [])

  const [data, setData] = useState([])
  const [filteredData, setFilteredData] = useState([])
  const [loading, setLoading] = useState(true)
  const [keyword, setKeyword] = useState('')

  const [appState, setAppState] = useState(AppState.currentState);
  
  useEffect(() => {
      const subscription = AppState.addEventListener('change', nextAppState => {
        console.log('アプリの状態が変わりました:', nextAppState);
        setAppState(nextAppState);
  
        // フォアグラウンドに戻った場合の処理
        if (nextAppState === 'active') {
          console.log('アプリがフォアグラウンドに戻りました!');
          setLoading(true)
          getQSC()
        }
      });
  
      // クリーンアップ処理
      return () => {
        subscription.remove();
      };
    }, []);

  const onSearch = useCallback(() => {
    setFilteredData(data.filter(item => String(item.store_name).toLowerCase().includes(keyword.toLowerCase())))
  }, [keyword, data])

  const getQSC = async () => {
    await ShiftServices.getListQSC()
      .then(res => {
        if (res.success) {
          let list = []
          for (let i = 0; i < res.data.data.length; i++) {
            let element = res.data.data[i]

            // let table1 = []
            // let table2 = []
            // for (let j = 0; j < element?.evaluation_reports?.before_latest?.evaluations.length; j++) {
            //   let elementTable1 = element.evaluation_reports?.before_latest?.evaluations[j]

            //   table1.push([`${elementTable1.point ?? 0}`, `${elementTable1.percent ?? 0}%`])
            // }

            // for (let k = 0; k < element?.evaluation_reports?.latest?.evaluations.length; k++) {
            //   let elementTable2 = element?.evaluation_reports?.latest.evaluations[k]

            
            
            //   table2.push([`${elementTable2.po
            if (element) {
              let item = {
                id: element?.store?.id,


                store_name: element?.store?.store_name,
                image_path: element?.store?.logo,
                time: element?.time,
                seat1: null,
                seat2: element?.store?.seats,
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
              }
              list.push(item)
            }
          }

          setData(list)
          setFilteredData(list)
          setLoading(false)
        } else {
          Alert.alert(res)
          setLoading(false)
        }
      })
      .catch(error => {
        Alert.alert(error.message)
      })
  }

  const onPressDetail = useCallback(item => {
    navigation.navigate(ScreenName.QSC_DETAIL, {
      storeId: item.id,
    })
  }, [])

  return (
    <View style={[Layout.fill, BackgroundColors.white]}>
      <View style={[Layout.fill, BackgroundColors.white, Gutters.smallHPadding]}>
        {loading ? (
          <ActivityIndicator size="large" color={Colors.grey1} />
        ) : (
          <ScrollView showsVerticalScrollIndicator={false}>
            <Search onChangeText={setKeyword} onSubmit={onSearch} />
            <View
              style={{ flexDirection: 'row', marginBottom: 8, marginHorizontal: 10, justifyContent: 'space-between' }}>
              <TouchableOpacity
                onPress={() => setKeyword('')}
                style={[BackgroundColors.blue, { flex: 1, height: 44, borderRadius: 5, justifyContent: 'center' }]}>
                <Text style={{ textAlign: 'center', color: 'white', fontWeight: 'bold' }}>クリア</Text>
              </TouchableOpacity>
              <View style={{ width: 16 }} />
              <TouchableOpacity
                onPress={onSearch}
                style={[BackgroundColors.yellow, { flex: 1, height: 44, borderRadius: 5, justifyContent: 'center' }]}>
                <Text style={{ textAlign: 'center', color: 'white', fontWeight: 'bold' }}>検索</Text>
              </TouchableOpacity>
            </View>

            <Table borderStyle={BorderColors.greyBoder2} style={Gutters.smallVMargin}>
              <Row
                allowFontScaling={false}
                data={['店舗名', t('achievementRate'), '詳細へ']}
                flexArr={[3, 2, 2]}
                height={40}
                textStyle={[Gutters.smallMargin, Fonts.textCenter, Fonts.textBold, Fonts.textWhite]}
                style={{ backgroundColor: '#6fcfeb' }}
              />
              {filteredData.map((item, index) => {
                return (
                  <TableWrapper key={index} style={Layout.row}>
                    <Cell
                      allowFontScaling={false}
                      key={index + '01'}
                      data={item.store_name}
                      flex={3}
                      textStyle={[Gutters.smallMargin, Fonts.textTiny, Fonts.textCenter]}
                    />
                    <Cell
                      allowFontScaling={false}
                      key={index + '02'}
                      data={item.tableDataCurrentTime2[0][1]}
                      flex={2}
                      textStyle={[Gutters.smallMargin, Fonts.textTiny, Fonts.textCenter]}
                    />
                    <Cell
                      allowFontScaling={false}
                      key={index + '03'}
                      data={
                        <TouchableOpacity
                          onPress={() => onPressDetail(item)}
                          style={[
                            BackgroundColors.blue,
                            {
                              margin: 8,
                              paddingVertical: 8,
                            },
                          ]}>
                          <Text style={{ textAlign: 'center', color: 'white', fontWeight: 'bold' }}>詳細</Text>
                        </TouchableOpacity>
                      }
                      flex={2}
                      textStyle={[Gutters.smallMargin, Fonts.textTiny, Fonts.textCenter]}
                    />
                  </TableWrapper>
                )
              })}
            </Table>
          </ScrollView>
        )}
      </View>
      <Footer />
    </View>
  )
}

export default QSCContainer
