import React, { useState, useEffect, useMemo } from 'react'
import { View, Alert, TouchableOpacity, Text, AppState } from 'react-native'
import { useTheme } from '@/Theme'
import { useTranslation } from 'react-i18next'
import { Header, Footer, Paging } from '@/Components'
import { QuestionItem } from '../../Containers'
import { useNavigation } from '@react-navigation/native'
import { FlatList } from 'react-native-gesture-handler'
import ScreenName from '@/Navigators/Navigators'
import { SurveyServices } from '@/Services/SurveyServices'

const NUMBER_RENDER_ITEM = 9999
const MAX_PAGE = 5

const QuestionnaireContainer = ({ route }) => {
  const { t } = useTranslation()
  const { Common, Gutters, Layout, Images, BackgroundColors, Fonts, Colors } = useTheme()
  const navigation = useNavigation()
  const [surveys, setSurvey] = useState([])
  const [testSurveys, setTestSurvey] = useState([])
  const [timerSurveys, setTimerSurvey] = useState([])
  const [context, setContext] = useState(true)
  const [page, setPage] = useState(0)

  const data = useMemo(
    () =>
      context
        ? surveys.slice(page * NUMBER_RENDER_ITEM, page * NUMBER_RENDER_ITEM + NUMBER_RENDER_ITEM)
        : testSurveys.slice(page * NUMBER_RENDER_ITEM, page * NUMBER_RENDER_ITEM + NUMBER_RENDER_ITEM),
    [context, surveys, testSurveys]
  )

  const surveyBadge = useMemo(() => surveys.filter(item => item.status !== 1).length > 0, [surveys])
  const testSurveyBadge = useMemo(() => testSurveys.filter(item => item.status !== 1).length > 0, [testSurveys])

  const [appState, setAppState] = useState(AppState.currentState);
  
    useEffect(() => {
      const subscription = AppState.addEventListener('change', nextAppState => {
        console.log('アプリの状態が変わりました:', nextAppState);
        setAppState(nextAppState);
  
        // フォアグラウンドに戻った場合の処理
        if (nextAppState === 'active') {
          console.log('アプリがフォアグラウンドに戻りました!');
          getSurvey()
        }
      });
  
      // クリーンアップ処理
      return () => {
        subscription.remove();
      };
    }, []);

  useEffect(() => {
    const unsubscribe = navigation.addListener('focus', () => {
      getSurvey()
    })
    return unsubscribe
  }, [navigation])

  const getSurvey = async () => {
    Promise.all([SurveyServices.getListSurvey(), SurveyServices.getListTestSurvey(), SurveyServices.getListTimerSurvey()])
      .then(res => {
        setSurvey(res[0].data)
        setTestSurvey(res[1].data)
        setTimerSurvey(res[2].data)
        console.log(res[2].data)
      })
      .catch(error => {
        Alert.alert(error.message)
      })
  }

  return (
    <View style={[Layout.fill, BackgroundColors.white]}>
      <Header isShowBack title={t('questionnaire')} rightIcon iconName={Images.questionnaireTest} />
      <View style={[Common.body]}>
        <View style={[Common.container]}>
        {timerSurveys.length > 0 && 
            <View
            style={{
                flexDirection: 'row',
                paddingTop: 8,
                paddingHorizontal: 10,
              }}>
                <TouchableOpacity
                style={[
                    Common.smallBorderRadius,
                    BackgroundColors.orange,
                    {
                    flex: 1,
                    height: 70,
                    alignItems: 'center',
                    justifyContent: 'center',
                    },
                ]}
                onPress={() => navigation.navigate(ScreenName.QUESTIONNAIRETIMER)}>
                    <Text
                        adjustsFontSizeToFit
                        minimumFontScale={0.5}
                        allowFontScaling
                        style={[
                        Fonts.textRegular,
                        Fonts.textBold,
                        {
                            color: Colors.white,
                        },
                        ]}>
                        勤続アンケート
                    </Text>
                    <Text
                        adjustsFontSizeToFit
                        minimumFontScale={0.5}
                        allowFontScaling
                        style={[
                        Fonts.textTiny,
                        {
                            color: Colors.white,
                            paddingTop: 4,
                        },
                        ]}>
                        ※必ずご回答してください
                    </Text>
                </TouchableOpacity>
            </View>
        }
          <FlatList
            data={data}
            keyExtractor={(item, index) => `${item.id} ${index}`}
            ListHeaderComponent={() => {
              return (
                <View
                  style={{
                    flexDirection: 'row',
                    paddingTop: 8,
                    paddingHorizontal: 10,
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
                        Fonts.textSmall,
                        Fonts.textBold,
                        {
                          color: context ? Colors.white : Colors.grey2,
                        },
                      ]}>
                      アンケート
                    </Text>
                    {surveyBadge && <View style={[Common.redDot, BackgroundColors.orange]} />}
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
                        Fonts.textSmall,
                        Fonts.textBold,
                        {
                          color: !context ? Colors.white : Colors.grey2,
                        },
                      ]}>
                      テスト
                    </Text>
                    {testSurveyBadge && <View style={[Common.redDot, BackgroundColors.orange]} />}
                  </TouchableOpacity>
                </View>
              )
            }}
            renderItem={({ item }) => (
              <QuestionItem
                listQuestionItem={item}
                onPress={() => navigation.navigate(ScreenName.QUESTIONNAIREDETAIL, item)}
              />
            )}
            style={[Gutters.smallTMargin]}
            extraData={{
              context,
              data,
            }}
          />
        </View>

        {surveys.length > 0 ? (
          <Paging maxPage={MAX_PAGE} numberRenderItem={NUMBER_RENDER_ITEM} page={page} setPage={setPage} data={data} />
        ) : null}
      </View>

      <Footer />
    </View>
  )
}

export default QuestionnaireContainer
