import React, { useState, useEffect, useCallback } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import {
  View,
  Text,
  SectionList,
  ActivityIndicator,
  KeyboardAvoidingView,
  Platform,
  Alert,
  TouchableOpacity,
  AppState,
} from 'react-native'
import { useTheme } from '@/Theme'
import { useTranslation } from 'react-i18next'
import { Header, Footer, Search, Paging } from '@/Components'
import { NewsServices } from '../../Services/NewsServices'
import { UserServices } from '@/Services/UserServices'
import GetUnRead from '@/Store/News/GetUnRead'
import ScreenName from '@/Navigators/Navigators'
import { useNavigation } from '@react-navigation/native'
import moment from 'moment'
import 'moment/locale/ja'
import Icon from 'react-native-vector-icons/Feather'
moment.locale('ja')

const NewsContainer = ({ navigation }) => {
  const { t } = useTranslation()
  const { Layout, Fonts, BackgroundColors, Common, Gutters, Colors, BorderColors } = useTheme()
  const [page, setPage] = useState(0)
  const [loading, setLoading] = useState(true)
  const [listNews, setListNews] = useState([])
  const [searchText, setSearchText] = useState('')
  const NUMBER_RENDER_ITEM = 9999
  const MAX_PAGE = 5
  const dispatch = useDispatch()
  const newsUnRead = useSelector(state => state.news.newsUnRead)
  const [isRole, setRole] = useState()
  const navigation1 = useNavigation()

  const [appState, setAppState] = useState(AppState.currentState);

  useEffect(() => {
    const subscription = AppState.addEventListener('change', nextAppState => {
      console.log('アプリの状態が変わりました:', nextAppState);
      setAppState(nextAppState);

      // フォアグラウンドに戻った場合の処理
      if (nextAppState === 'active') {
        console.log('アプリがフォアグラウンドに戻りました!');
        setLoading(true)
        getListNews()
        dispatch(GetUnRead.action())
      }
    });

    // クリーンアップ処理
    return () => {
      subscription.remove();
    };
  }, []);


  useEffect(() => {
    getListNews()
    dispatch(GetUnRead.action())
  }, [dispatch, getListNews, newsUnRead])

  useEffect(() => {
    const unsubscribe = navigation1.addListener('focus', () => {
      dispatch(GetUnRead.action())
      getListNews()
    })
    return unsubscribe
  }, [getListNews, navigation1])

  const [listID, setListID] = useState([])
  const getListNews = useCallback(async () => {
    try {
      await UserServices.getRole().then(res => {
        if (res.success) {
          setRole(res.data.role)
        }
      })
      let datatemp = []

      await NewsServices.getListNews(searchText).then(res => {
        if (res.success) {
          setListID(res.data.map(d => d.id))
          res.data.map(item => {
            if (datatemp.filter(i => moment(i.month).month() == moment(item.delivery_date).month()).length != 0) {
              let indexObj = datatemp.indexOf(
                datatemp.filter(i => moment(i.month).month() == moment(item.delivery_date).month())[0]
              )
              datatemp[indexObj].data.push({
                id: item.id,
                read: item.is_read,
                day: item.delivery_date,
                title: item.title,
                detail: item.content,
                segment_id: item.segment_id,
                file: item.file,
                file_name: item.file_name,
              })
            } else {
              let obj = {
                month: item.delivery_date,
                data: [
                  {
                    id: item.id,
                    read: item.is_read,
                    day: item.delivery_date,
                    title: item.title,
                    detail: item.content,
                    segment_id: item.segment_id,
                    file: item.file,
                    file_name: item.file_name,
                  },
                ],
              }
              datatemp.push(obj)
            }
          })
          setListNews(datatemp)
        } else {
            console.log(res.message)
          Alert.alert(res.message)
        }
        setLoading(false)
      })
    } catch (error) {
      Alert.alert(error.message)
    }
  }, [searchText])

  const onPressReadNews = async month => {
    navigation.navigate(ScreenName.NEWS_DETAIL, {
      id: month.id,
      listID: listID,
    })
    await NewsServices.readingNews(month.id)
      .then(res => {
        if (res.success) {
          getListNews()
          dispatch(GetUnRead.action())
        }
      })
      .catch(error => {
        Alert.alert(error.message)
      })
  }

  const Item = ({ month }) => (
    <View>
      <View style={[BorderColors.greyBorderBottom2, Gutters.smallBMargin]}></View>

      <View style={[Gutters.smallHPadding]}>
        <TouchableOpacity onPress={() => onPressReadNews(month)}>
          {month?.read == 1 ? (
            <Text allowFontScaling={false} style={[Fonts.textRight, { color: Colors.grey1 }]}>
              {moment(month?.day).format('M月D日 HH:mm')}
            </Text>
          ) : (
            <Text allowFontScaling={false} style={[Gutters.smallBPadding, Fonts.textRight, { color: Colors.yellow }]}>
              {moment(month.day).format('M月D日 HH:mm')}●
            </Text>
          )}
          {month?.file ? (
            <Text allowFontScaling={false} style={[Fonts.textSmall, Gutters.tinyBPadding]}>
              {month?.title}
                <View style={[Gutters.smallLPadding]}></View>
                <Icon name="paperclip" size={15} />
            </Text>
          ) : (
            <Text allowFontScaling={false} style={[Fonts.textSmall, Gutters.tinyBPadding]}>
              {month?.title}
            </Text>
          )}
          <Text allowFontScaling={false} numberOfLines={1} style={[Fonts.textTiny, Gutters.smallBPadding]}>
            {month?.detail?.replace(/<\/?[^>]+(>|$)/g, '')}
          </Text>
        </TouchableOpacity>
      </View>
    </View>
  )

  return (
    <KeyboardAvoidingView enabled={false} behavior={Platform.OS === 'ios' ? 'padding' : 'height'} style={Layout.fill}>
      <View style={[Layout.fill, BackgroundColors.white]}>
        <Header
          // isShowBack
          title={t('listNews')}
          rightIcon
        />

        <Search onChangeText={setSearchText} onSubmit={getListNews} />

        {loading ? (
          <View style={[Layout.fill, Layout.center]}>
            <ActivityIndicator size="large" color={Colors.grey1} />
          </View>
        ) : (
          <View style={[BackgroundColors.white, Layout.fill]}>
            <SectionList
              style={BackgroundColors.transparent}
              sections={listNews.slice(page * NUMBER_RENDER_ITEM, page * NUMBER_RENDER_ITEM + NUMBER_RENDER_ITEM)}
              keyExtractor={(item, index) => item + index}
              renderItem={({ item }) => <Item month={item} />}
              renderSectionHeader={({ section: { month } }) => (
                <Text allowFontScaling={false} style={[Fonts.textSmall, BackgroundColors.blue, Gutters.tinyPadding]}>
                  {moment(month)
                    .format('ll')
                    .slice(0, moment(month).format('ll').length - (moment(month).date().toString().length + 1))}
                </Text>
              )}
            />
            {listNews.length > 0 ? (
              <View style={Gutters.regularTMargin}>
                <Paging
                  maxPage={MAX_PAGE}
                  numberRenderItem={NUMBER_RENDER_ITEM}
                  page={page}
                  setPage={setPage}
                  data={listNews}
                />
              </View>
            ) : null}
            {isRole === 2 || isRole === 3 || isRole === 4 || isRole === 5 ? (
              <View style={[Layout.center, Gutters.largeHMargin, Gutters.largeBMargin]}>
                <TouchableOpacity
                  onPress={() => navigation.navigate(ScreenName.CREATE_NEW)}
                  style={[Layout.fullWidth, Common.button.base, BackgroundColors.yellow]}>
                  <Text allowFontScaling={false} style={Fonts.textRegular}>
                    {t('newnews')}
                  </Text>
                </TouchableOpacity>
              </View>
            ) : null}
          </View>
        )}
      </View>
      <Footer choice={0} />
    </KeyboardAvoidingView>
  )
}

export default NewsContainer
