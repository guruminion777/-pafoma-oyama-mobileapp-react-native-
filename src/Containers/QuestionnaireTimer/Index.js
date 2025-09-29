import React, { useState, useEffect, useMemo } from 'react'
import { View, Alert, TouchableOpacity, Text, AppState } from 'react-native'
import { useTheme } from '@/Theme'
import { useTranslation } from 'react-i18next'
import { Header, Footer, Paging } from '@/Components'
import { QuestionTimerItem } from '../../Containers'
import { useNavigation } from '@react-navigation/native'
import { FlatList } from 'react-native-gesture-handler'
import ScreenName from '@/Navigators/Navigators'
import { SurveyServices } from '@/Services/SurveyServices'

const NUMBER_RENDER_ITEM = 9999
const MAX_PAGE = 5

const QuestionnaireTimerContainer = ({ route }) => {
  const { t } = useTranslation()
  const { Common, Gutters, Layout, Images, BackgroundColors, Fonts, Colors } = useTheme()
  const navigation = useNavigation()
  const [surveys, setSurvey] = useState([])
  const [page, setPage] = useState(0)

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

  const data = useMemo(
    () =>
    surveys.slice(page * NUMBER_RENDER_ITEM, page * NUMBER_RENDER_ITEM + NUMBER_RENDER_ITEM),
    [surveys]
  )

  useEffect(() => {
    const unsubscribe = navigation.addListener('focus', () => {
      getSurvey()
    })
    return unsubscribe
  }, [navigation])

  const getSurvey = async () => {
    Promise.all([SurveyServices.getListTimerSurvey()])
      .then(res => {
        setSurvey(res[0].data)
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
        <View
            style={{
                flexDirection: 'column',
                paddingTop: 8,
                paddingHorizontal: 10,
                alignItems: 'center'
            }}>
            <View
                style={[
                    Common.button.outline,
                    BackgroundColors.white,
                    {
                        height: 44,
                        alignItems: 'center',
                        justifyContent: 'center',
                        paddingHorizontal: 50,
                    },
                ]}>
                <Text
                    adjustsFontSizeToFit
                    minimumFontScale={0.5}
                    allowFontScaling
                    style={[
                    Fonts.textSmall,
                    Fonts.textBold,
                    ]}>
                    勤続アンケート
                </Text>
            </View>
            <Text
                adjustsFontSizeToFit
                minimumFontScale={0.5}
                allowFontScaling
                style={[
                Fonts.textTiny,
                {
                    paddingTop: 4,
                },
                ]}>
                ※必ずご回答してください
            </Text>    
        </View>
          <FlatList
            data={data}
            keyExtractor={(item, index) => `${item.id} ${index}`}
            renderItem={({ item }) => (
              <QuestionTimerItem
                listQuestionItem={item}
                onPress={() => navigation.navigate(ScreenName.QUESTIONNAIRETIMERDETAIL, item)}
              />
            )}
            style={[Gutters.smallTMargin]}
            extraData={{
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

export default QuestionnaireTimerContainer
