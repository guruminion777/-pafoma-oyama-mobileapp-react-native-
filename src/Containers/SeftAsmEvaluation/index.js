/*
 * キャリアアップ - 自己評価申請
 */
import React, { useState, useEffect } from 'react'
import { WebView } from 'react-native-webview'
import { View, Text, TouchableOpacity, ActivityIndicator, ScrollView, Alert, AppState } from 'react-native'
import { useNavigation } from '@react-navigation/native'

import ScreenName from '@/Navigators/Navigators'
import { useTheme } from '@/Theme'
import { useTranslation } from 'react-i18next'
import { Footer, RadarChart } from '../../Components'
import { SelfAssessmentService } from '@/Services/SelfAssessmentService'

import HTMLView from 'react-native-htmlview';

const SeftAsmEvaluationContainer = () => {  
  const { t } = useTranslation()
  const navigation = useNavigation()
  const { Common, Fonts, Gutters, Layout, Colors, BackgroundColors } = useTheme()

  const [loading, setLoading] = useState(true)
  const [listStaffEvaluation, setListStaffEvaluation] = useState([])
  const [isSelfAsm, setIsSelfAsm] = useState(false)
  const [sheetName, setSheetName] = useState('')
  const [errorMessage, setErrorMessage] = useState('')
  const [limitDate, setLimitDate] = useState(0)
  const [comment, setComment] = useState('')
  const [isEventStart, setIsEventStart] = useState(true)
  const [isEventDead, setIsEventDead] = useState(true)
  const [listEvents, setListEvents] = useState([])

  const [appState, setAppState] = useState(AppState.currentState);
  
  useEffect(() => {
    const subscription = AppState.addEventListener('change', nextAppState => {
      console.log('アプリの状態が変わりました:', nextAppState);
      setAppState(nextAppState);

      // フォアグラウンドに戻った場合の処理
      if (nextAppState === 'active') {
        console.log('アプリがフォアグラウンドに戻りました!');
        setLoading(true)
        getStaffEvaluation()
      }
    });

    // クリーンアップ処理
    return () => {
      subscription.remove();
    };
  }, []);

  useEffect(() => {
    getStaffEvaluation()
  }, [])

  useEffect(() => {
    const unsubscribe = navigation.addListener('focus', () => {
      getStaffEvaluation()
    })
    return unsubscribe
  }, [navigation])

  const getStaffEvaluation = async () => {
    setLoading(true)
    setListStaffEvaluation([])
    setIsSelfAsm(false)
    await SelfAssessmentService.getStaffAssessmentEvaluation()
      .then(res => {
        if (res.success) {
          let listStaffAsm = []
          setLimitDate(res.data?.limitDate ?? 0)
          setComment(res.data?.comment)
          let item = {
            name: res.data.name,
            data:
              res.data.items.length >= 5
                ? [
                    {
                      [res.data.items[0].name]: [res.data.items[0].score],
                      [res.data.items[1].name]: [res.data.items[1].score],
                      [res.data.items[2].name]: [res.data.items[2].score],
                      [res.data.items[3].name]: [res.data.items[3].score],
                      [res.data.items[4].name]: [res.data.items[4].score],
                    },
                  ]
                : [],
          }
          listStaffAsm.push(item)
          setListStaffEvaluation(listStaffAsm)
        } else {
          setErrorMessage(res.message)
        }
      })
      .catch(error => {
        Alert.alert(error.message)
      })

    await SelfAssessmentService.getStaffAssessmentEvaluationDetail()
      .then(res => {
        if (res.success) {
          console.log(res.data);
          setSheetName(res.data.name)
          // setIsEventStart(res.data.isCareerupEventStart)
          // setIsEventDead(res.data.isCareerupEventDead)
          setListEvents(res.data.careerupEvents)
          setIsSelfAsm(res.data?.is_self_asm)
        }
      })
      .catch(error => {
        Alert.alert(error.message)
      })
    setLoading(false)
  }

  return (
    <View style={[Layout.fill, BackgroundColors.white]}>
      <View style={[Layout.fill, Gutters.smallHPadding]}>
        {loading ? (
          <ActivityIndicator size="large" color={Colors.grey1} />
        ) : errorMessage ? (
          <View style={[Layout.fill, Layout.center]}>
            <Text allowFontScaling={false}>{errorMessage}</Text>
          </View>
        ) : (
          <ScrollView showsVerticalScrollIndicator={false}>
            {listEvents.length > 0 && listEvents.map((item, index) => (
              item.isCareerupEventStart ? (
              <View>
                <TouchableOpacity
                  disabled={item.isCareerupEventDead}
                  style={Gutters.regularTMargin}
                  onPress={() => navigation.navigate(ScreenName.SELF_ASSESSMENT_EVALUATION_DETAIL, {
                    event_id: item.id,
                  })}>
                  <View
                    style={[
                      Gutters.largePadding,
                      Gutters.largeTMargin,
                      Gutters.smallLMargin,
                      Gutters.smallRMargin,
                      Common.smallBorderRadius,
                      { backgroundColor: item.isCareerupEventDead ? Colors.grey : Colors.blue },
                    ]}>
                    <View style={[Gutters.largeVMargin, Layout.center]}>
                      <Text allowFontScaling={false} style={[Fonts.textRegular, Fonts.textWhite, Fonts.textBold]}>
                        {item.title}
                      </Text>
                      {/* {!!limitDate && ( */}
                      {/* <Text allowFontScaling={false} style={[Fonts.textSmall, Fonts.textWhite]}>
                        申請期限: あと{limitDate}日
                      </Text> */}
                      {/* )} */}
                    </View>
                  </View>
                </TouchableOpacity>

                {listStaffEvaluation.data?.length > 0 &&
                  listStaffEvaluation.map((item, index) => (
                    <RadarChart key={index} data={item.data} color={Colors.blue} />
                  ))}
              </View>
              ) : (
                <View>
                <View
                    style={[
                      Gutters.largePadding,
                      Gutters.largeTMargin,
                      Gutters.smallLMargin,
                      Gutters.smallRMargin,
                      Common.smallBorderRadius,
                      { backgroundColor: Colors.grey },
                    ]}>
                    <View style={[Gutters.largeVMargin, Layout.center]}>
                      <Text allowFontScaling={false} style={[Fonts.textRegular, Fonts.textWhite, Fonts.textBold]}>
                      {t('beforStartCareerup')}
                      </Text>
                      {/* {!!limitDate && ( */}
                      {/* <Text allowFontScaling={false} style={[Fonts.textSmall, Fonts.textWhite]}>
                        申請期限: あと{limitDate}日
                      </Text> */}
                      {/* )} */}
                    </View>
                  </View>
              </View>
              )
            ))}
            <View style={[Layout.fill, Gutters.largeHPadding]}>
            <HTMLView
              addLineBreaks={false}
              value={ `<head><meta name="viewport" content="width=device-width, initial-scale=1.0"></head>
                        ${comment ?? ''} ` }
            />
              {/* <WebView
                style={{ height: 600 }}
                source={{
                  html: `<head><meta name="viewport" content="width=device-width, initial-scale=1.0"></head>
                        ${comment ?? ''} `,
                }}
              /> */}
            </View>
          </ScrollView>
          
        )}
      </View>
      <Footer />
    </View>
  )
}

export default SeftAsmEvaluationContainer
