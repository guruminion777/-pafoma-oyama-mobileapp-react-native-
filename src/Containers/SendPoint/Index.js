import React, { useState, useEffect } from 'react'
import {
  View,
  Text,
  ActivityIndicator,
  Alert,
  Image,
  RefreshControl,
  KeyboardAvoidingView,
  Platform,
} from 'react-native'
import { useTheme } from '@/Theme'
import { useTranslation } from 'react-i18next'
import { Header, Search, Footer } from '../../Components'
import { useNavigation } from '@react-navigation/native'
import { FlatList, TouchableOpacity } from 'react-native-gesture-handler'
import { PointServices } from '../../Services/PointServices'
import Styles from '../../Theme/container/SendPoint'
import { Config } from '../../Config/index'
import { CountUp } from 'use-count-up'
import ScreenName from '@/Navigators/Navigators'

const SendPointContainer = () => {
  const { t } = useTranslation()
  const { Common, Fonts, Gutters, Layout, BackgroundColors, Colors, Images } = useTheme()
  const styles = Styles(Common, Fonts, Gutters, Layout, BackgroundColors, Colors)
  const navigation = useNavigation()
  const [data, setData] = useState([])
  const [loading, setLoading] = useState(true)
  const [loading1, setLoading1] = useState(true)

  const [mypoint, setmyPoint] = useState()
  const [mypoint1, setmyPoint1] = useState(0)
  const [textSearch, setTextSearch] = useState('')

  useEffect(() => {
    search('')
    const unsubscribe = navigation.addListener('focus', () => {
      getPoint()
    })
    return unsubscribe
  }, [navigation])

  const getPoint = async () => {
    await PointServices.getPoint()
      .then(res => {
        if (res.success) {
          setLoading1(false)

          setTimeout(() => {
            setmyPoint(res.data)
            setmyPoint1(res.data.remaining_points)
          }, 100)
        } else {
          Alert.alert(res.message)
        }
      })

      .catch(error => {
        Alert.alert(error.message)
      })
  }

  const search = async text => {
    setTextSearch(text)
    setLoading(true)

    await PointServices.search(text)
      .then(res => {
        if (res.success) {
          setData(Object.values(res.data).filter(item => item.date_of_retirement === null))
          setLoading(false)
        }
      })
      .catch(error => {
        Alert.alert(error.message)
      })
  }
  const resetSearch = async () => {
    setTextSearch('')
    setLoading(true)

    await PointServices.search('')
      .then(res => {
        if (res.success) {
          setData(Object.values(res.data).filter(item => item.date_of_retirement === null))
          setLoading(false)
        }
      })
      .catch(error => {
        Alert.alert(error.message)
      })
  }

  const renderItem = ({ item }) => {
    return (
      <View style={[Gutters.regularTMargin, Gutters.regularHMargin]}>
        <View style={[Layout.row, Gutters.regularBMargin]}>
          <Image style={[Common.box100, { borderRadius: 60 }]} source={{ uri: `${Config.IMAGE_URL}${item.avatar}` }} />
          <View style={styles.userWrapper}>
            <Text allowFontScaling={false} style={Fonts.textSmall}>
              {`${t('belongs')} : ${item.store ? item.store.store_name : ''}`}
              {/* {`: ${item.store ? item.store.id : ''}`} */}
            </Text>
            <Text allowFontScaling={false} style={Fonts.textSmall}>
              {item?.lname + ' ' + item?.fname}
            </Text>
            {mypoint1 < 5 ? (
              <View style={Common.button.disabled}>
                <Text allowFontScaling={false} style={[Fonts.textSmall, Fonts.textWhite]}>
                  {t('sendPoint')}
                </Text>
              </View>
            ) : (
              <TouchableOpacity
              style={[Layout.fullWidth]}
              onPress={() =>
                navigation.navigate(ScreenName.CREATE_SEND_POINT, {
                  userData: item,
                  type: 0,
                })
              }
            >
              <View style={Common.button.base}>
                <Text allowFontScaling={false} style={[Fonts.textSmall, Fonts.textWhite]}>
                  {t('sendPoint')}
                </Text>
              </View>
            </TouchableOpacity>
            )}
            
          </View>
        </View>
      </View>
    )
  }

  return (
    // <KeyboardAvoidingView enabled={false} behavior={Platform.OS === 'ios' ? 'padding' : 'height'} style={Layout.fill}>
    <View style={Layout.fill}>
      <View style={[Layout.fill, BackgroundColors.white]}>
        <Header isShowBack title={t('giveValuePoint')} rightIcon iconName={Images.point} />
        {loading1 ? (
          <ActivityIndicator size="large" color={Colors.grey1} />
        ) : (
          <View style={[Layout.fill, Gutters.tinyTMargin]}>
            <View style={[Layout.center, Gutters.smallPadding, BackgroundColors.orange1]}>
              <View style={[Layout.col, Layout.center]}>
                <Text allowFontScaling={false} style={[Fonts.unitText, Fonts.textWhite, Fonts.textBold]}>
                  {t('sendMonthPoints')}
                </Text>
                <View style={{alignSelf: 'flex-center'}}>
                  <Text style={[Fonts.textCenter, Fonts.titleSmall, Fonts.textWhite]}>
                    <CountUp isCounting end={mypoint1 ?? 0} duration={0.6} />
                  </Text>
                  <Text allowFontScaling={false} style={[styles.unitText, Fonts.textWhite]}>
                    P
                  </Text>
                </View>
              </View>
            </View>
            <View style={Common.container}>
              <Search value={textSearch} deleteText={resetSearch} onChangeText={search} />

              <FlatList
                refreshControl={<RefreshControl refreshing={loading} onRefresh={resetSearch} />}
                showsVerticalScrollIndicator={false}
                data={data}
                keyExtractor={item => item.id}
                renderItem={renderItem}
              />
            </View>
          </View>
        )}
      </View>
      <Footer />
    </View>
    // </KeyboardAvoidingView>
  )
}

export default SendPointContainer
