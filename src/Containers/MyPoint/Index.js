/*
 * バリューポイント履歴
 */
import React, { useState, useEffect, useMemo } from 'react'
import { View, Text, Image, ActivityIndicator, Alert, Dimensions, Modal, Pressable, AppState } from 'react-native'
import { useTheme } from '@/Theme'
import { useTranslation } from 'react-i18next'
import { Header, Footer, Paging } from '@/Components'
import { useNavigation } from '@react-navigation/native'
import { FlatList, TouchableOpacity } from 'react-native-gesture-handler'
import { PointServices } from '../../Services/PointServices'
import { CountUp } from 'use-count-up'
import moment from 'moment'
import Icon from 'react-native-vector-icons/AntDesign'
import Styles from '../../Theme/container/SendPoint'
import ScreenName from '@/Navigators/Navigators'
import { ScrollView } from 'react-native-gesture-handler'
import { useDispatch } from 'react-redux'
import GetUnRead from '@/Store/News/GetUnRead'

const { width } = Dimensions.get('window')
const NUMBER_RENDER_ITEM = 9999
const MAX_PAGE = 5

const MyPointContainer = () => {
  const { t } = useTranslation()
  const { Common, Fonts, Gutters, Layout, Images, BackgroundColors, MetricsSizes, Colors, BorderColors } = useTheme()
  const styles = Styles(Common, Fonts, Gutters, Layout, BackgroundColors, Colors)
  const navigation = useNavigation()
  const [page, setPage] = useState(0)
  const [mypoints, setDataPoint] = useState(0)
  const [myPointReceived, setMyPointReceived] = useState([])
  const [myPointSended, setMyPointSended] = useState([])
  const [loading, setLoading] = useState(true)
  const [showModal, setShowModal] = useState(false)
  const [targetPoint, setTargetPoint] = useState()  
  const [context, setContext] = useState(true)
  const [receivedPoints, setReceivePoints] = useState(0)
  const [sendedPoints, setSendPoints]  = useState(0)
  const [isRead, setIsRead] = useState(0)
  const dispatch = useDispatch()

  const [appState, setAppState] = useState(AppState.currentState);
  
    useEffect(() => {
      const subscription = AppState.addEventListener('change', nextAppState => {
        console.log('アプリの状態が変わりました:', nextAppState);
        setAppState(nextAppState);
  
        // フォアグラウンドに戻った場合の処理
        if (nextAppState === 'active') {
          console.log('アプリがフォアグラウンドに戻りました!');
          setLoading(true)
          getPoint()
        }
      });
  
      // クリーンアップ処理
      return () => {
        subscription.remove();
      };
    }, []);

  const data = useMemo(
    () =>
      context
        ? myPointReceived.slice(page * NUMBER_RENDER_ITEM, page * NUMBER_RENDER_ITEM + NUMBER_RENDER_ITEM)
        : myPointSended.slice(page * NUMBER_RENDER_ITEM, page * NUMBER_RENDER_ITEM + NUMBER_RENDER_ITEM),
    [context, myPointReceived, myPointSended]
  )
  useEffect(() => {
    getPoint()
  }, [])
  useEffect(() => {
    setLoading(true)
    const unsubscribe = navigation.addListener('focus', () => {
      getPoint()
    })
    return unsubscribe
  }, [navigation])
  const getPoint = () => {
    PointServices.getMyPointReceived()
      .then(res => {
        if (res.success) {
          setMyPointReceived(res?.data[0])
          setMyPointSended(res?.data[1])
          setLoading(false)
        } else {
          Alert.alert(res.message)
          console.log('lỗi :', res.message)
        }
      })
      .catch(error => {
        Alert.alert(error.message)
        setLoading(false)
      })
    PointServices.getPoint()
      .then(res => {
        if (res.success) {
          setLoading(false)
          setTimeout(() => {
            if (isNaN(Number(res.data.receive_points))) {
              setReceivePoints(0)
            } else {
              setReceivePoints(Number(res.data.receive_points))
            }
            if (isNaN(Number(res.data.send_points))) {
              setSendPoints(0)
            } else {
              setSendPoints(Number(res.data.send_points))
            }
            if (isNaN(Number(res.data.remaining_points))) {
              setDataPoint(0)
            } else {
              setDataPoint(Number(res.data.remaining_points))
            }
          }, 100)
        } else {
          Alert.alert(res.message)
          setLoading(false)
        }
      })
      .catch(error => {
        Alert.alert(error.message)
        setLoading(false)
      })
  }

  const isReadReceived = (index, item) => {
    PointServices.setPointReceivedRead(item?.id)
    .then(res => {
      if (res.success) {
        dispatch(GetUnRead.action())
        const tempPointReceived = [...myPointReceived]
        tempPointReceived[index].is_read = 1
        setMyPointReceived(tempPointReceived)      
        setShowModal(true)
      } else {
        Alert.alert(res.message)
        console.log('lỗi :', res.message)
      }
    })
    .catch(error => {
      Alert.alert(error.message)
      setLoading(false)
    })
  }

  const renderItem = ({ item, index }) => {
    const date = moment(item?.updated_at ?? item?.created_at)
    const year = date.format('YYYY年')
    const month = date.format('M月D日')
    const time = date.format('HH:mm')
    return (
      <TouchableOpacity
        onPress={() => {
          setTargetPoint(item)
          item?.type === 'received' && item?.is_read === 0 ? isReadReceived(index, item) : setShowModal(true)
        }}>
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
          <View style={[Layout.fill, BorderColors.greyBoder2, Gutters.tinyLMargin, Gutters.tinyRMargin, Common.smallBorderRadius]}>
            <View style={[Layout.row, Gutters.smallPadding]}>
              <View style={[Layout.fill]}>
                <Text allowFontScaling={false} style={[Fonts.textSmall, Fonts.textBold]}>
                  {context ? t('receivePointsText') : t('pointSend')}
                </Text>
                {item?.is_read !== 1 ? (
                  <View style={[Common.redDotMyPoint, BackgroundColors.orange]} />
                ) : null}
                <View style={Layout.row}>
                  {item.type == 'received' || item.type == 'send' || item.type == 'client' ? (
                    <>
                      <Text allowFontScaling={false} style={Fonts.titleSmall}>
                        {item?.point}
                      </Text>
                      <Text
                        allowFontScaling={false}
                        style={[Fonts.textRegular, Fonts.textBold, Gutters.smallTMargin, { top: 4 }]}>
                        P
                      </Text>
                    </>
                  ) : null}
                  {item?.type == 'received' && (
                    <Text allowFontScaling={false} style={[Fonts.textSmall, Fonts.textBold, Gutters.smallTMargin, Gutters.smallTMargin, { top: 7, left: 10 }]}>
                      {item?.attribute?.attribute_name}
                    </Text>
                  )}
                  {item?.type == 'send' && (
                    <Text allowFontScaling={false} style={[Fonts.textSmall, Fonts.textBold, Gutters.smallTMargin, { top: 7, left: 10 }]}>
                      {item?.attribute?.attribute_name}
                    </Text>
                  )}
                </View>
              </View>
            </View>

            <View style={[BackgroundColors.blue, Gutters.smallPadding, Layout.fill, Common.tinyBorderRadius]}>
              <Text allowFontScaling={false} style={[Fonts.textSmall, Gutters.smallPadding, Fonts.textBold]}>
                <Icon
                  name={item?.type !== 'received' && item?.type !== 'client' ? 'arrowright' : 'arrowleft'}
                  color={Colors.text}
                  size={MetricsSizes.regular}
                />
                {item?.type === 'received'
                  ? item?.sender 
                    ?  ` ${item?.sender?.staff_info?.lname + ' ' + item?.sender?.staff_info?.fname}(${
                          item?.sender?.staff_info?.store?.store_name
                        })`
                    : '削除済ユーザー'
                  : item?.type === 'send'
                  ? item?.receiver
                    ? `${' '}${item?.receiver?.staff_info?.lname + ' ' + item?.receiver?.staff_info?.fname}(${
                        item?.receiver?.staff_info?.store?.store_name
                      })`
                    : '削除済ユーザー'
                  : ''}
              </Text>
              {item?.type != 'client' && (
                <Image
                  style={[Layout.tinyIcon, Gutters.regularLMargin]}
                  source={
                    item.icon == 1
                      ? Images.iconSmile1
                      : item.icon == 2
                      ? Images.iconSmile2
                      : item.icon == 3
                      ? Images.iconSmile3
                      : item.icon == 4
                      ? Images.iconSmile4
                      : Images.iconSmile5
                  }
                />
              )}
              <Text numberOfLines={1} allowFontScaling={false} style={[Fonts.textSmall, Gutters.smallPadding]}>
                {item?.message}
              </Text>
            </View>
          </View>
        </View>
      </TouchableOpacity>
    )
  }

  const Popup = () => (
    <Modal visible={showModal} transparent={true} animationType={'slide'}>
    <ScrollView contentContainerStyle={{flexGrow: 1}}>
      <View style={[Layout.fill, Layout.center]}>
        <View style={[Layout.fullSize, Layout.positionAbsolute, BackgroundColors.text, { opacity: 0.5 }]} />
        <View
          style={[{ width: width * 0.9 }, BackgroundColors.white, BorderColors.blueBoder2, Common.smallBorderRadius, Gutters.smallTMargin, Gutters.smallBMargin]}>
          <View
            style={[
              BackgroundColors.blue,
              Layout.row,
              Gutters.smallVPadding,
              {
                borderRadius: 5,
                alignItems: 'center',
                justifyContent: 'center',
                position: 'relative',
              },
            ]}>
            <Text allowFontScaling={false} style={[Fonts.textSmall, Fonts.textBold, Fonts.textWhite]}>
              コメント
            </Text>
          </View>

          {!!targetPoint && (
            <View>
              <View style={[Layout.row, Gutters.smallPadding]}>
                <View style={[Layout.fill]}>
                  <Text allowFontScaling={false} style={[Fonts.textSmall, Fonts.textBold]}>
                    {context ? t('receivePointsText') : t('pointSend')}
                  </Text>
                  <View style={Layout.row}>
                    {targetPoint.type == 'received' || targetPoint.type == 'send' || targetPoint.type == 'client' ? (
                      <>
                        <Text allowFontScaling={false} style={Fonts.titleSmall}>
                          {targetPoint?.point}
                        </Text>
                        <Text
                          allowFontScaling={false}
                          style={[Fonts.textRegular, Fonts.textBold, Gutters.smallTMargin, { top: 4 }]}>
                          P
                        </Text>
                      </>
                    ) : null}
                    {targetPoint?.type == 'received' && (
                      <Text allowFontScaling={false} style={[Fonts.textSmall, Fonts.textBold, Gutters.smallTMargin, Gutters.smallTMargin, { top: 7, left: 10 }]}>
                        {targetPoint?.attribute?.attribute_name}
                      </Text>
                    )}
                    {targetPoint?.type == 'send' && (
                      <Text allowFontScaling={false} style={[Fonts.textSmall, Fonts.textBold, Gutters.smallTMargin, { top: 7, left: 10 }]}>
                        {targetPoint?.attribute?.attribute_name}
                      </Text>
                    )}
                  </View>
                </View>
              </View>
              <View style={[Gutters.smallPadding, Layout.rowHCenter, Common.tinyBorderRadius]}>
                <Text allowFontScaling={false} style={[Fonts.textSmall, Fonts.textBold]}>
                  コメント/メッセージ内容
                </Text>
              </View>

              <View style={[Gutters.smallPadding, Layout.rowHCenter, Common.tinyBorderRadius]}>
                <Text>{targetPoint.message}</Text>
              </View>

              <View style={[Gutters.smallPadding, Layout.rowHCenter, Common.tinyBorderRadius, { marginTop: 20 }]}>
                <Text allowFontScaling={false} style={[Fonts.textSmall, Fonts.textBold]}>
                  送信者
                </Text>
              </View>

              <View style={[Gutters.smallPadding, Layout.rowHCenter, Common.tinyBorderRadius]}>
                {targetPoint?.type === 'received' ? (
                  !targetPoint?.sender_user ? (
                  <View>
                    <Text style={[Fonts.textSmall, Gutters.smallPadding, { color: Colors.red3 }]}>
                      削除済ユーザーです。
                    </Text>
                  </View>
                  ) : (
                    targetPoint?.sender_user.date_of_retirement ? (
                    <View>
                      <Text allowFontScaling={false} style={[Fonts.textSmall, Gutters.smallPadding]}>
                        {targetPoint?.sender?.staff_info?.lname + ' ' + targetPoint?.sender?.staff_info?.fname}(
                        {targetPoint?.sender?.staff_info?.store?.store_name})
                      </Text>
                      <Text style={[Fonts.textSmall, Gutters.smallPadding, { color: Colors.red3 }]}>
                        退職済ユーザーです。
                      </Text>
                    </View>
                    ) : (
                      <View>
                      <Text allowFontScaling={false} style={[Fonts.textSmall, Gutters.smallPadding]}>
                        {targetPoint?.sender?.staff_info?.lname + ' ' + targetPoint?.sender?.staff_info?.fname}(
                        {targetPoint?.sender?.staff_info?.store?.store_name})
                      </Text>
                    </View>
                    )
                  )
                ) : targetPoint?.type === 'send' ? (
                  !targetPoint?.receiver ? (
                    <View>
                    <Text allowFontScaling={false} style={[Fonts.textSmall, Gutters.smallPadding, { color: Colors.red3 }]}>
                    削除済ユーザーです。
                    </Text>
                  </View>
                  ) : (
                    targetPoint?.receiver.staff_info.date_of_retirement ? (
                      <View>
                        <Text allowFontScaling={false} style={[Fonts.textSmall, Gutters.smallPadding]}>
                          {targetPoint?.receiver?.staff_info?.lname + ' ' + targetPoint?.receiver?.staff_info?.fname}(
                          {targetPoint?.receiver?.staff_info?.store?.store_name})
                        </Text>
                        <Text style={[Fonts.textSmall, Gutters.smallPadding, { color: Colors.red3 }]}>
                          退職済ユーザーです。
                        </Text>
                      </View>
                    ) : (
                    <View>
                      <Text allowFontScaling={false} style={[Fonts.textSmall, Gutters.smallPadding]}>
                        {targetPoint?.receiver?.staff_info?.lname + ' ' + targetPoint?.receiver?.staff_info?.fname}(
                        {targetPoint?.receiver?.staff_info?.store?.store_name})
                      </Text>
                    </View>
                    )
                  )
                ) : (
                  <Text allowFontScaling={false} style={[Fonts.textSmall, Gutters.smallPadding]}>
                    {targetPoint?.message}
                  </Text>
                )}
              </View>
              <View>
                {targetPoint?.type !== 'client' && (
                  <Image
                    style={[Layout.tinyIcon, Gutters.regularLMargin]}
                    source={
                      targetPoint.icon === 1
                        ? Images.iconSmile1
                        : targetPoint.icon === 2
                        ? Images.iconSmile2
                        : targetPoint.icon === 3
                        ? Images.iconSmile3
                        : targetPoint.icon === 4
                        ? Images.iconSmile4
                        : Images.iconSmile5
                    }
                  />
                )}
              </View>
            </View>
          )}
          {targetPoint?.type === 'received' && mypoints > 4  ? (
            !targetPoint?.sender_user || targetPoint?.sender_user.date_of_retirement ? (
              <View style={[Common.button.base, Gutters.smallMargin, BackgroundColors.grey, Gutters.largeTMargin]}>
                <Text allowFontScaling={false} style={[Fonts.textRegular, Fonts.textWhite]}>
                  返信
                </Text>
              </View>
            ) : (
              <Pressable onPress={() => {
                setShowModal(false)
                navigation.navigate(ScreenName.CREATE_SEND_POINT, {
                  userData: targetPoint?.sender_user,
                  type: 0,
                })
              }} style={Gutters.largeTMargin}>
              <View style={[Common.button.base, Gutters.smallMargin, BackgroundColors.orange1]}>
                <Text allowFontScaling={false} style={[Fonts.textRegular, Fonts.textWhite]}>
                  返信
                </Text>
              </View>
              </Pressable>
            )
          ) : null}          
          <Pressable onPress={() => setShowModal(false)} style={targetPoint?.type === 'received' && mypoints > 4 ? Gutters.largeBMargin : Gutters.largeVMargin}>
            <View style={[Common.button.base, Gutters.smallHMargin ]}>
              <Text allowFontScaling={false} style={[Fonts.textRegular, Fonts.textWhite]}>
                閉じる
              </Text>
            </View>
          </Pressable>
        </View>
      </View>
      </ScrollView>
    </Modal>
  )

  return (
    <View style={[Layout.fill, BackgroundColors.white]}>
      <Header isShowBack title={t('myNewPoint')} iconName={Images.point} rightIcon />
      {loading ? (
        <View style={[Layout.fill, BackgroundColors.white]}>
          <ActivityIndicator size="large" color={Colors.grey1} />
        </View>
      ) : (
        <View style={[Layout.fill, Gutters.tinyTMargin]}>
          <View style={[Layout.center, Gutters.smallPadding, BackgroundColors.orange1]}>
            <View style={[Layout.col, Layout.center]}>
              <Text allowFontScaling={false} style={[Fonts.unitText, Fonts.textWhite, Fonts.textBold]}>
              {context ? t('receivePointsMsg') : t('sendPointsMsg')}
              </Text>
              <View style={{alignSelf: 'flex-center'}}>
                <Text style={[Fonts.textCenter, Fonts.titleSmall, Fonts.textWhite]}>
                  <CountUp isCounting end={context ? receivedPoints : sendedPoints} duration={0.6} />
                </Text>
                <Text allowFontScaling={false} style={[styles.unitText, Fonts.textWhite]}>
                  P
                </Text>
              </View>
            </View>
          </View>
          <View style={Common.container}>
            <FlatList
              showsVerticalScrollIndicator={false}
              data={data}
              keyExtractor={(index, item) => item.toString()}
              ListHeaderComponent={() => {
                return (
                  <View style={{flexDirection: 'row', justifyContent: 'center'}}>
                    <View
                      style={{
                        flexDirection: 'row',
                        paddingTop: 16,
                        paddingHorizontal: 4,
                        alignSelf: 'flex-start',
                      }}>
                      <TouchableOpacity
                        style={[
                          Common.button.outline,
                          context ? BackgroundColors.blue : BackgroundColors.white,
                          {
                            flex: 1,
                            height: 44,
                            alignItems: 'center',
                            justifyContent: 'center',
                          },
                        ]}
                        onPress={() => setContext(true)}>
                        <Text
                          adjustsFontSizeToFit
                          minimumFontScale={0.5}
                          allowFontScaling
                          style={[
                            Fonts.unitText,
                            Fonts.textBold,
                            {
                              color: context ? Colors.white : Colors.black,
                            },
                          ]}>
                          {t('receivePointsText')}
                        </Text>
                      </TouchableOpacity>
                      <View style={{ width: 20 }} />
                      <TouchableOpacity
                        style={[
                          Common.button.outline,
                          !context ? BackgroundColors.blue : BackgroundColors.white,
                          {
                            flex: 1,
                            height: 44,
                            alignItems: 'center',
                            justifyContent: 'center',
                          },
                        ]}
                        onPress={() => setContext(false)}>
                        <Text
                          numberOfLines={1}
                          adjustsFontSizeToFit
                          minimumFontScale={0.5}
                          allowFontScaling
                          style={[
                            Fonts.unitText,
                            Fonts.textBold,
                            {
                              color: !context ? Colors.white : Colors.black,
                            },
                          ]}>
                          {t('sendPointsText')}
                        </Text>
                      </TouchableOpacity>
                    </View>
                  </View>
                )
              }}
              renderItem={renderItem}
              extraData={{
                context,
                data,
              }}
            />
            {data?.length != 0 ? (
              <Paging
                maxPage={MAX_PAGE}
                numberRenderItem={NUMBER_RENDER_ITEM}
                page={page}
                setPage={setPage}
                data={data}
              />
            ) : null}
          </View>
        </View>
      )}
      <Popup />
      <Footer />
    </View>
  )
}

export default MyPointContainer
