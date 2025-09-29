import React, { useState, useEffect, useCallback } from 'react'
import { useDispatch } from 'react-redux'
import { Footer, Search } from '@/Components'
import { View, Alert, ActivityIndicator, ScrollView, Text, TouchableOpacity, AppState } from 'react-native'
import { Table, TableWrapper, Cell, Row } from 'react-native-table-component'
import { useTheme } from '@/Theme'
import { useTranslation } from 'react-i18next'
import { ShiftServices } from '@/Services/ShiftServices'
import DecKpi from '@/Store/Kpi/DecKpi'
import ScreenName from '@/Navigators/Navigators'
import { useNavigation } from '@react-navigation/native'

const KPIContainer = () => {
  const dispatch = useDispatch()
  const { t } = useTranslation()
  const { BorderColors, BackgroundColors, Fonts, Gutters, Colors, Layout } = useTheme()
  const navigation = useNavigation()

  const [page, setPage] = useState(0)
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
          dispatch(DecKpi.action())
          getKPI()
        }
      });
  
      // クリーンアップ処理
      return () => {
        subscription.remove();
      };
    }, []);

  useEffect(() => {
    dispatch(DecKpi.action())
    getKPI()
  }, [dispatch, getKPI])

  const getKPI = useCallback(() => {
    ShiftServices.getListKPI()
      .then(res => {
        if (res.success) {
          setData(res.data.data)
          setFilteredData(res.data.data)
          setLoading(false)
        }
      })
      .catch(error => {
        setLoading(false)
        setTimeout(() => {
          Alert.alert(error.message)
        }, 100)
      })
  }, [])

  const onSearch = useCallback(() => {
    setFilteredData(data.filter(item => String(item.store_name).toLowerCase().includes(keyword.toLowerCase())))
  }, [keyword, data])

  const onPressDetail = useCallback(
    item => {
      navigation.navigate(ScreenName.KPI_DETAIL, {
        kpi: item,
      })
    },
    [navigation]
  )

  return (
    <View style={[Layout.fill, BackgroundColors.white]}>
      <View style={[Layout.fill, BackgroundColors.white, Gutters.smallHPadding]}>
        {loading ? (
          <ActivityIndicator size="large" color={Colors.grey1} />
        ) : (
          <ScrollView>
            <Search value={keyword} onChangeText={setKeyword} onSubmit={onSearch} />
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
                data={['店舗名', t('evaluation'), '詳細へ']}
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
                      data={item.avg_name}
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

export default KPIContainer
