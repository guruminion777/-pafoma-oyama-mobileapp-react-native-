import React, { useState, useEffect } from 'react'
import { useDispatch } from 'react-redux'
import { WebView } from 'react-native-webview'
import { View, Text, TouchableOpacity, Alert, ActivityIndicator, Dimensions, AppState } from 'react-native'
import { useTheme } from '@/Theme'
import { useTranslation } from 'react-i18next'
import { Footer, BaseModal } from '../../Components'
import { ScrollView } from 'react-native-gesture-handler'
import { useNavigation } from '@react-navigation/native'
import ScreenName from '@/Navigators/Navigators'
import { SkillMapServices } from '../../Services/SkillMapServices'
import DecNSkillMap from '@/Store/SkillMap/DecNSkillMap'

const { width } = Dimensions.get('window')

const ChallengeContainer = () => {
  const { t } = useTranslation()
  const dispatch = useDispatch()
  const { Common, Fonts, Gutters, Layout, Colors, BackgroundColors } = useTheme()
  const navigation = useNavigation()
  const [data, setData] = useState([])
  const [loading, setLoading] = useState(false)
  const [messageError, setMessageError] = useState()
  const [isOpenMoDal, setIsOpenMoDal] = useState(false)
  const [numberCanApply, setCanApply] = useState()
  const [limitSubmitChallenge, setLimitSubmitChallenge] = useState()
  const [dataRate, setDataRate] = useState([])

  const [appState, setAppState] = useState(AppState.currentState);
  
  useEffect(() => {
    const subscription = AppState.addEventListener('change', nextAppState => {
      console.log('アプリの状態が変わりました:', nextAppState);
      setAppState(nextAppState);

      // フォアグラウンドに戻った場合の処理
      if (nextAppState === 'active') {
        console.log('アプリがフォアグラウンドに戻りました!');
        setLoading(true)
        dispatch(DecNSkillMap.action())
        getPoint()
      }
    });

    // クリーンアップ処理
    return () => {
      subscription.remove();
    };
  }, []);
  
  useEffect(() => {
    dispatch(DecNSkillMap.action())
    getPoint()
  }, [])

  useEffect(() => {
    const unsubscribe = navigation.addListener('focus', () => {
      getPoint()
    })
    return unsubscribe
  }, [navigation])

  const getPoint = async () => {
    // setLoading(true)
    await SkillMapServices.getRate()
      .then(res => {
        setLoading(false)
        if (res.success) {
          for (let i = 0; i < res.data.skill_rate.length; i++) {
            dataRate.push(parseInt(res.data.skill_rate[i].rate, 10) / 100)
          }
          setTimeout(() => {
            setDataRate(dataRate)
          }, 2000)
        } else {
          Alert.alert(res.message)
        }
      })
      .catch(error => {
        Alert.alert(error.message)
      })
    await SkillMapServices.getChallenge()
      .then(res => {
        if (res.success) {
          setLimitSubmitChallenge(res.data?.skillmap_application_limit)
          setCanApply(res.data?.number_items_can_applied)
          setData(res.data)
          setLoading(false)
        }
      })
      .catch(error => {
        setMessageError(error.message)
        setIsOpenMoDal(true)
      })
  }

  return (
    <View style={[Layout.fill, BackgroundColors.white]}>
      <View style={[Common.body, Gutters.smallHPadding]}>
        <ScrollView showsVerticalScrollIndicator={false}>
          {loading ? (
            <ActivityIndicator size="large" color={Colors.grey1} />
          ) : (
            <View>
              <View
                style={{
                  widthL: width,
                  heightL: 20,
                }}
              />
              <TouchableOpacity
                // disabled={data?.is_active_challenge == false ? true : false}
                style={Gutters.regularTMargin}
                disabled={data.is_active_challenge == false}
                onPress={() => navigation.navigate(ScreenName.CHALLENGGE_LIST, limitSubmitChallenge)}>
                <View
                  style={[
                    Gutters.largePadding,
                    data.is_active_challenge == false ? BackgroundColors.grey1 : BackgroundColors.blue,
                    Gutters.largeMargin,
                    Common.smallBorderRadius,
                  ]}>
                  <View style={[Gutters.largeVMargin, Layout.center]}>
                    <Text allowFontScaling={false} style={[Fonts.textRegular, Fonts.textWhite, Fonts.textBold]}>
                      {data.is_active_challenge == false ? t('notChallenge') : t('challengePossible')}
                    </Text>
                    {/* <Text allowFontScaling={false} style={[Gutters.smallVPadding, Fonts.textWhite, Fonts.textBold]}>
                      {data.is_active_challenge == false ? t('limitNextSubmitChallenge') : t('limitSubmitChallenge')}
                      {numberCanApply}
                    </Text> */}
                  </View>
                </View>
              </TouchableOpacity>
            </View>
          )}
          <View style={[Layout.fill, Gutters.largeHPadding]}>
            <WebView
              style={{ height: 600 }}
              source={{
                html: `<head><meta name="viewport" content="width=device-width, initial-scale=1.0"></head>
                      ${data?.comment ?? ''} `,
              }}
            />
          </View>
        </ScrollView>
      </View>

      <Footer />
      <BaseModal
        isNotification
        isOpen={isOpenMoDal}
        message={messageError}
        onSave={() => {
          setIsOpenMoDal(false)
        }}
      />
    </View>
  )
}

export default ChallengeContainer
