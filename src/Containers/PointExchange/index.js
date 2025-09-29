import React, { useState, useEffect } from 'react'
import ScreenName from '@/Navigators/Navigators'
import {
  View,
  StyleSheet,
  FlatList,
  ActivityIndicator,
  Alert,
  Text,
  AppState,
} from 'react-native'
import { useTheme } from '@/Theme'
import { useTranslation } from 'react-i18next'
import { Header, Footer } from '@/Components'
import { ListPointExchangeItem } from '@/Containers'
import { useNavigation } from '@react-navigation/native'
import { PointExchangeServices } from '@/Services/PointExchangeServices'
import AnimatedNumbers from 'react-native-animated-numbers'
import { CountUp } from 'use-count-up'

const PointExchangeContainer = () => {
  const { t } = useTranslation()
  const { Fonts, Gutters, Images, BackgroundColors, Layout, Colors } =
    useTheme()
  const navigation = useNavigation()
  const styles = StyleSheet.create({
    container: { backgroundColor: Colors.white, padding: 10 },
  })
  const [pointExchange, setLists] = useState([])
  const [myPoint, setMyPoint] = useState(0)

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
          getList()
        }
      });
  
      // クリーンアップ処理
      return () => {
        subscription.remove();
      };
    }, []);

  useEffect(() => {
    getList()
  }, [])

  useEffect(() => {
    const unsubscribe = navigation.addListener('focus', () => {
      getList()
    })
    return unsubscribe
  }, [navigation])

  const getList = () => {
    PointExchangeServices.getList()
      .then((res) => {
        if (res.success) {
          setLists(res.data?.point_product)
          setLoading(false)
        } else {
          Alert.alert(res.message)
        }
      })
      .catch((error) => {
        Alert.alert(error.message)
      })
    PointExchangeServices.getPoint()
      .then((res) => {
        if (res.success) {
          setLoading(false)
          setTimeout(() => {
            setMyPoint(res.data?.staff_info?.my_point)
          }, 50)
        } else {
          Alert.alert(res.message)
        }
      })
      .catch((error) => {
        Alert.alert(error.message)
      })
  }

  return (
    <View style={[Layout.fill, BackgroundColors.white]}>
      <Header
        isShowBack
        title={t('exchangePoint')}
        rightIcon
        iconName={Images.exchangePoints}
      />
      {loading ? (
        <View style={Layout.fill}>
          <ActivityIndicator size="large" color={Colors.grey1} />
        </View>
      ) : (
        <View style={Layout.fill}>
          <View
            style={[
              styles.container,
              Layout.rowCenter,
              Layout.justifyContentBetween,
            ]}
          >
            <View style={Gutters.smallPadding}>
              <Text
                allowFontScaling={false}
                style={[Fonts.textCenter, Fonts.textRegular]}
              >
                {t('currentPoint')}
              </Text>
            </View>
            <View style={[Gutters.largeMargin, Layout.rowCenter]}>
              {/* <AnimatedNumbers
                includeComma
                animationDuration={500}
                animateToNumber={myPoint ?? 0}
                fontStyle={[Fonts.textCenter, Fonts.titleSmall, Fonts.textBlue]}
              /> */}
              <Text
                style={[Fonts.textCenter, Fonts.titleSmall, Fonts.textBlue]}
              >
                <CountUp isCounting end={myPoint ?? 0} duration={0.6} />
              </Text>

              <Text
                allowFontScaling={false}
                style={[
                  { bottom: -6 },
                  Fonts.textBold,
                  Fonts.textRegular,
                  Fonts.textBlue,
                ]}
              >
                P
              </Text>
            </View>
          </View>
          <View
            style={[Gutters.smallPadding, Layout.fill, BackgroundColors.greyW1]}
          >
            <FlatList
              showsVerticalScrollIndicator={false}
              data={pointExchange}
              keyExtractor={(item, index) => index.toString()}
              renderItem={({ item }) => (
                <ListPointExchangeItem
                  myPoint={myPoint}
                  listPointExchangeItem={item}
                  onPress={() =>
                    navigation.navigate(ScreenName.POINT_EXCHANGE_DETAIL, item)
                  }
                />
              )}
            />
          </View>
        </View>
      )}
      <View>
        <Footer />
      </View>
    </View>
  )
}

export default PointExchangeContainer
