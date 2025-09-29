import React, { useState, useEffect, useMemo } from 'react'
import { useDispatch } from 'react-redux'
import { View, Text, TouchableOpacity, ScrollView, Alert, FlatList, ActivityIndicator } from 'react-native'
import { useTheme } from '@/Theme'
import { useTranslation } from 'react-i18next'
import { Header, Footer, RenderUnderLine } from '@/Components'
import { useNavigation } from '@react-navigation/native'
import ScreenName from '@/Navigators/Navigators'
import { CountUp } from 'use-count-up'
import DecPoint from '@/Store/Point/DecPoint'
import { PointServices } from '@/Services/PointServices'

const PointContainer = () => {
  const { t } = useTranslation()
  const dispatch = useDispatch()
  const { Common, Fonts, Gutters, Layout, BackgroundColors, Colors, Images } = useTheme()
  const navigation = useNavigation()
  const [loading, setLoading] = useState(true)
  const [dataPoint, setDataPoint] = useState({})
  const [pointLimit, setPointLimit] = useState(0)
  const [descriptionAttribute, setDescriptionAttribute] = useState([])
  const [receivePoints, setReceivePoints] = useState(0)
  const [myPointReceived, setMyPointReceived] = useState([])

  useEffect(() => {
    dispatch(DecPoint.action())
    getPoint()
    getMyPoint()
  }, [dispatch])

  useEffect(() => {
    const unsubscribe = navigation.addListener('focus', () => {
      getPoint()
      getMyPoint()
    })
    return unsubscribe
  }, [navigation])

  const getPoint = async () => {
    await PointServices.getPoint()
      .then(res => {
        if (res.success) {
          setLoading(false)
          setDataPoint(res.data)
          setDescriptionAttribute(res.data.listAttribute)
          setTimeout(() => {
            if (isNaN(Number(res.data.receive_points))) {
              setReceivePoints(0)
            } else {
              setReceivePoints(Number(res.data.receive_points))
            }
          }, 100)
          setTimeout(() => {
            setPointLimit(res.data.remaining_points)
          }, 400)
        } else {
          Alert.alert(res.message)
        }
      })
      .catch(error => {
        Alert.alert(error.message)
      })
  }

  const getMyPoint = async () => {
    await PointServices.getMyPointReceived()
    .then(res => {
        setMyPointReceived(res?.data[0])
    })
    .catch(error => {
        Alert.alert(error.message)
    })
  }

  const myPointReceivedBadge = useMemo(() => (myPointReceived || []).filter(item => item.is_read !== 1).length > 0, [myPointReceived])

  const Button = ({ text, onPress, primary }) => {
    return (
      <TouchableOpacity style={Layout.fullWidth} onPress={onPress}>
        <View
          style={[
            Common.button.outline,
            Gutters.tinyMargin,
            {
              backgroundColor: primary ? Colors.yellow : Colors.white,
              borderColor: primary ? Colors.yellow : Colors.blue,
            },
          ]}
        >
          <Text
            allowFontScaling={false}
            style={[
              Fonts.textSmall,
              Fonts.textBlue,
              Fonts.center,
              {
                color: primary ? Colors.white : Colors.blue,
              },
            ]}
          >
            {text}
          </Text>
        </View>
      </TouchableOpacity>
    )
  }

  const Button2 = ({ text, onPress, primary }) => {
    return (
      <TouchableOpacity style={Layout.fullWidth} onPress={onPress}>
        <View
          style={[
            Common.button.outline,
            Gutters.tinyMargin,
            {
              backgroundColor: primary ? Colors.yellow : Colors.white,
              borderColor: primary ? Colors.yellow : Colors.blue,
            },
          ]}
        >
          <Text
            allowFontScaling={false}
            style={[
              Fonts.textSmall,
              Fonts.textBlue,
              Fonts.center,
              {
                color: primary ? Colors.white : Colors.blue,
              },
            ]}
          >
            {text}
          </Text>
        </View>
        {myPointReceivedBadge && 
            <View style={[Common.redDotPoint, BackgroundColors.orange]} />
        }
        
      </TouchableOpacity>
    )
  }

  return (
    <View style={[Layout.fill, BackgroundColors.white]}>
      <Header isShowBack title={t('valuePoint1')} rightIcon iconName={Images.point} />
      <View style={[Common.body, Gutters.smallHPadding]}>
        <ScrollView showsVerticalScrollIndicator={false}>
          {loading ? (
            <ActivityIndicator size="large" color={Colors.grey1} />
          ) : (
            <View>
              <View style={[Layout.center, Gutters.smallTMargin, Gutters.smallBMargin]}>
                <View style={[Gutters.smallBMargin]}>
                  <View style={[Layout.row, Layout.center]}>
                    <Text allowFontScaling={false} style={[Fonts.textRegular, Fonts.textYellow, Gutters.largeRMargin]}>
                      {t('receivePointTitle')}
                    </Text>
                    <View style={[Layout.alignItemsEnd, Layout.row, Gutters.regularLMargin]}>
                      <Text style={[Fonts.textLarge, Fonts.textYellow, Fonts.textBold]}>
                        <CountUp isCounting end={receivePoints ?? 0} duration={0.6} />
                      </Text>
                      <Text
                        allowFontScaling={false}
                        style={[
                          Fonts.textRegular,
                          Fonts.textYellow,
                          Fonts.textBold,
                          Layout.positionAbsolute,
                          { bottom: 5, right: -15 },
                        ]}
                      >
                        P
                      </Text>
                    </View>
                  </View>
                </View>

                <View style={[Gutters.smallBMargin]}>
                  <View style={[Layout.row, Layout.center]}>
                    <Text allowFontScaling={false} style={[Fonts.textRegular, Fonts.textYellow, Gutters.largeRMargin]}>
                      {t('likePoint')}
                    </Text>
                    <View style={[Layout.alignItemsEnd, Layout.row, Gutters.regularLMargin]}>
                      <Text style={[Fonts.textLarge, Fonts.textYellow, Fonts.textBold]}>
                        <CountUp isCounting end={pointLimit ?? 0} duration={0.6} />
                      </Text>

                      <Text
                        allowFontScaling={false}
                        style={[
                          Fonts.textRegular,
                          Fonts.textYellow,
                          Fonts.textBold,
                          Layout.positionAbsolute,
                          { bottom: 5, right: -15 },
                        ]}
                      >
                        P
                      </Text>
                    </View>
                  </View>
                </View>
              </View>
              <View style={Gutters.largeBMargin}>
                <Button
                  primary
                  text={t('giveValuePoint')}
                  onPress={() => navigation.navigate(ScreenName.SEND_POINT, dataPoint)}
                />
                <Button2 text={t('myNewPoint')} onPress={() => navigation.navigate(ScreenName.MYPOINT)} />
              </View>

              <View>
                <View style={Gutters.regularVPadding}>
                  <RenderUnderLine
                    text={t('valueAttribute')}
                    color={Colors.blue}
                    tintColor={Colors.blue}
                  />
                </View>
                <FlatList
                  data={descriptionAttribute}
                  keyExtractor={(_, index) => index.toString()}
                  renderItem={({ item }) => (
                    <View style={[Gutters.smallLMargin]}>
                      <View
                        style={{
                          margin: 0,
                          paddingLeft: 30,
                          paddingRight: 30,
                          paddingTop: 8,
                          paddingBottom: 8,
                          borderRadius: 20,
                          alignItems: "center",
                          justifyContent: "center",
                          backgroundColor: Colors.blue,
                          alignSelf: 'flex-start',
                        }}
                      >
                        <Text
                          style={[Fonts.textSmall, { color: Colors.white, flexShrink: 1, flexWrap: "wrap" }]}
                        >
                          {item.attribute_name}
                        </Text>
                      </View>                    
                      <View>
                      
                      </View>
                      {item.attribute_description !== '' && (
                        <Text allowFontScaling={false} style={[Gutters.smallLMargin, Gutters.smallBMargin, Gutters.smallTMargin]}>
                        {item.attribute_description}
                      </Text>
                      )}
                      {item.attribute_description === '' && (
                        <Text allowFontScaling={false} style={[Gutters.smallLMargin, Gutters.smallBMargin, Gutters.smallTMargin]}>
                        &nbsp;
                      </Text>
                      )}
                    </View>
                  )}
                />
              </View>
            </View>
          )}
        </ScrollView>
      </View>
      <Footer />
    </View>
  )
}

export default PointContainer
