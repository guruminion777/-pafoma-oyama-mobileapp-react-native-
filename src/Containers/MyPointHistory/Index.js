import React, { useState, useEffect, useCallback, useMemo } from 'react'
import { View, Text, Dimensions, ActivityIndicator, KeyboardAvoidingView, Image, Alert, Platform, AppState } from 'react-native'
import { useTheme } from '@/Theme'
import { useTranslation } from 'react-i18next'
import { Header, Footer, Paging } from '@/Components'
import { FlatList } from 'react-native-gesture-handler'
import Icon from 'react-native-vector-icons/AntDesign'
import { PointServices } from '../../Services/PointServices'
import moment from 'moment'
const { width } = Dimensions.get('window')
const NUMBER_RENDER_ITEM = 9999
const MAX_PAGE = 5
const MyPointHistoryContainer = () => {
  const { t } = useTranslation()
  const { Common, Fonts, Gutters, Layout, Images, BackgroundColors, MetricsSizes, Colors, BorderColors } = useTheme()
  const [page, setPage] = useState(0)
  const [pointHistory, setPointHistory] = useState([])
  const [pointProductHistory, setPointProductHistory] = useState([])
  const [loading, setLoading] = useState(true)

  const [appState, setAppState] = useState(AppState.currentState);
  
    useEffect(() => {
      const subscription = AppState.addEventListener('change', nextAppState => {
        console.log('アプリの状態が変わりました:', nextAppState);
        setAppState(nextAppState);
  
        // フォアグラウンドに戻った場合の処理
        if (nextAppState === 'active') {
          console.log('アプリがフォアグラウンドに戻りました!');
          setLoading(true)
          getPointHistoryUser()
        }
      });
  
      // クリーンアップ処理
      return () => {
        subscription.remove();
      };
    }, []);

  const historyList = useMemo(
    () =>
      pointHistory.concat(pointProductHistory).sort((lhs, rhs) => {
        const lhsDate = moment(lhs.created_at)
        const rhsDate = moment(rhs.created_at)
        return rhsDate.diff(lhsDate)
      }),
    [pointHistory, pointProductHistory]
  )

  useEffect(() => {
    getPointHistoryUser()
  }, [getPointHistoryUser])

  const getPointHistoryUser = useCallback(async () => {
    await PointServices.getPointHistoryUser()
      .then(res => {
        if (res.success) {
          for (let i = 0; i < res.data.transactions.length; i++) {
            if (res.data.transactions[i].type === 'client') {
              pointHistory.push(res.data.transactions[i])
            }
          }
          setPointHistory(pointHistory)
          setPointProductHistory(res.data.point_product_transactions)
          setLoading(false)
        } else {
          Alert.alert(res.message)
        }
      })
      .catch(error => {
        Alert.alert(error.message)
      })
  }, [pointHistory])

  const renderItem = ({ item }) => {
    const date = moment(item?.updated_at ?? item?.created_at)
    const year = date.format('YYYY年')
    const month = date.format('M月D日')
    const time = date.format('HH:mm')

    return (
      <View style={[Layout.row, Gutters.largeTMargin]}>
        <View style={[{ width: width * 0.2 }, Gutters.smallTMargin]}>
          <Text allowFontScaling={false} style={[Fonts.textRegular, Fonts.textCenter]}>
            {year}
          </Text>
          <Text allowFontScaling={false} style={[Fonts.textRegular, Fonts.textCenter]}>
            {month}
          </Text>
          <Text allowFontScaling={false} style={[Fonts.textRegular, Fonts.textCenter]}>
            {time}
          </Text>
        </View>
        <View style={[Layout.fill, BorderColors.greyBoder2, Gutters.tinyLMargin, Common.smallBorderRadius]}>
          <View style={[Layout.row, Gutters.smallPadding]}>
            <View style={Layout.fill}>
              <Text allowFontScaling={false} style={Fonts.textSmall}>
                {item.type === 'received' || item.type === 'client' ? t('earnedPoints') : t('usedPoints')}
              </Text>
              <View style={Layout.row}>
                <Text allowFontScaling={false} style={Fonts.titleSmall}>
                  {item?.point}
                </Text>
                <Text
                  allowFontScaling={false}
                  style={[Fonts.textRegular, Fonts.textBold, Gutters.smallTMargin, { top: 4 }]}
                >
                  P
                </Text>
              </View>
            </View>
            {/* <View style={Layout.fill}>
              <Text allowFontScaling={false} style={Fonts.textSmall}>
                {t('pointSend')}
              </Text>
              <View style={Layout.row}>
                {item?.type == 'send' && (
                  <>
                    <Text allowFontScaling={false} style={Fonts.titleSmall}>
                      {item?.point}
                    </Text>
                    <Text
                      allowFontScaling={false}
                      style={[
                        Fonts.textRegular,
                        Fonts.textBold,
                        Gutters.smallTMargin,
                        { top: 4 },
                      ]}
                    >
                      P
                    </Text>
                  </>
                )}
              </View>
            </View> */}
          </View>
          <View
            style={[
              BackgroundColors.blue,
              Gutters.smallPadding,
              Layout.row,
              Layout.rowHCenter,
              Common.tinyBorderRadius,
            ]}
          >
            {item?.type && (
              <Icon
                name={item?.type !== 'received' && item?.type !== 'client' ? 'arrowright' : 'arrowleft'}
                color={Colors.text}
                size={MetricsSizes.regular}
              />
            )}
            {item?.type === 'received' ? (
              <Text allowFontScaling={false} style={Fonts.textSmall}>
                {' '}
                {item?.sender?.staff_info?.lname + ' ' + item?.sender?.staff_info?.fname}(
                {item?.sender?.staff_info?.store?.store_name})
              </Text>
            ) : item?.type === 'send' ? (
              <Text allowFontScaling={false} style={Fonts.textSmall}>
                {' '}
                {item?.receiver?.staff_info?.lname + ' ' + item?.receiver?.staff_info?.fname}(
                {item?.receiver?.staff_info?.store?.store_name})
              </Text>
            ) : item?.point_product ? (
              <Text allowFontScaling={false} style={Fonts.textSmall}>
                {' '}
                ポイント交換
              </Text>
            ) : (
              <Text allowFontScaling={false} style={Fonts.textSmall}>
                {' '}
                {item?.message}
              </Text>
            )}
            {item?.type !== 'client' && item?.type !== undefined && (
              <Image
                style={[Layout.tinyIcon, Gutters.regularLMargin]}
                source={
                  item.icon === 1
                    ? Images.iconSmile1
                    : item.icon === 2
                    ? Images.iconSmile2
                    : item.icon === 3
                    ? Images.iconSmile3
                    : item.icon === 4
                    ? Images.iconSmile4
                    : Images.iconSmile5
                }
              />
            )}
          </View>
        </View>
      </View>
    )
  }

  return (
    <KeyboardAvoidingView enabled={false} behavior={Platform.OS === 'ios' ? 'padding' : 'height'} style={Layout.fill}>
      <View style={[Layout.fill, BackgroundColors.white]}>
        <Header
          // isShowBack
          title={t('pointHistory')}
          rightIcon
          iconName={Images.point}
        />
        <View style={Layout.fill}>
          <View style={[Common.container]}>
            {loading ? (
              <View style={[Layout.fill, Layout.center]}>
                <ActivityIndicator size="large" color={Colors.grey1} />
              </View>
            ) : (
              <FlatList
                showsVerticalScrollIndicator={false}
                data={historyList.slice(page * NUMBER_RENDER_ITEM, page * NUMBER_RENDER_ITEM + NUMBER_RENDER_ITEM)}
                keyExtractor={(index, item) => item.toString()}
                renderItem={renderItem}
                extraData={{ historyList, page }}
              />
            )}
          </View>
          {historyList.length !== 0 ? (
            <Paging
              maxPage={MAX_PAGE}
              numberRenderItem={NUMBER_RENDER_ITEM}
              page={page}
              setPage={setPage}
              data={historyList}
            />
          ) : null}
        </View>
      </View>
      <Footer choice={1} />
    </KeyboardAvoidingView>
  )
}

export default MyPointHistoryContainer
