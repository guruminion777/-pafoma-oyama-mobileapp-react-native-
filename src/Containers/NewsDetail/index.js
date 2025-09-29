import React, { useState, useEffect, useMemo, useCallback } from 'react'
import ScreenName from '@/Navigators/Navigators'
import { useDispatch } from 'react-redux'
import { Header, Footer, BaseModal } from '@/Components'
import { View, Text, TouchableOpacity, Alert, useWindowDimensions } from 'react-native'
import { useTheme } from '@/Theme'
import { useTranslation } from 'react-i18next'
import { NewsServices } from '../../Services/NewsServices'
import { WebView } from 'react-native-webview'
import GetUnRead from '@/Store/News/GetUnRead'
import moment from 'moment'
import 'moment/locale/ja'
import Icon from 'react-native-vector-icons/Feather'
import { black } from 'react-native-paper/lib/typescript/styles/colors'
moment.locale('ja')

const NewsDetailContainer = ({ navigation, route }) => {
  let webViewRef = null
  const { t } = useTranslation()
  const dimension = useWindowDimensions()

  const { Common, Fonts, Gutters, Colors, BorderColors, BackgroundColors, Layout } = useTheme()
  const listID = useMemo(() => route.params.listID, [route.params.listID])
  const max = useMemo(() => listID[listID.length - 1], [listID])
  const min = useMemo(() => listID[0], [listID])
  const [index, setIndex] = useState(listID.indexOf(route.params.id))
  const id = useMemo(() => {
    return listID[index]
  }, [index, listID])
  const [news, setNews] = useState({})
  const [loading, setLoading] = useState(false)
  const [attempt, setAttempt] = useState(false)
  const dispatch = useDispatch()
  const [newsContent, setNewsContent] = useState('')
  const content = useMemo(
    () =>
        String(newsContent),
    [dimension.height, dimension.width, newsContent]
  )

  useEffect(() => {
    detail(id)
  }, [detail, id])

  const onPressReadNews = useCallback(
    id => {
      NewsServices.readingNews(id)
        .then(res => {
          if (res.success) {
            dispatch(GetUnRead.action())
            setLoading(false)
            setAttempt(false)
          }
        })
        .catch(error => {
          Alert.alert(error.message)
        })
    },
    [dispatch]
  )

  const detail = useCallback(
    usecid => {
      setLoading(true)
      setAttempt(true)
      NewsServices.getDetailNews(id)
        .then(res => {
          if (res.success) {
            setNews(res.data)
            setNewsContent(res.data.content)
            onPressReadNews(res.data.id)
          } else {
            Alert.alert(res.message)
            navigation.navigate(ScreenName.NEWS)
          }
        })
        .catch(error => {
          Alert.alert(error.message)
          navigation.navigate(ScreenName.NEWS)
        })
        .finally(() => {
          setLoading(false)
          setAttempt(false)
        })
    },
    [id, navigation, onPressReadNews]
  )

  return (
    <View style={[Layout.fill, BackgroundColors.white]}>
      <Header rightIcon isShowBack title={t('newsDetail')} />
      <View style={Layout.fill}>
        <Text
          allowFontScaling={false}
          style={[Fonts.textSmall, Fonts.textRight, Gutters.smallMargin, { color: Colors.grey1 }]}>
          {news?.delivery_date ? moment(news.delivery_date).format('M月D日 HH:mm') : null}
        </Text>
        <View style={[Layout.center, Gutters.regularBMargin]}>
          {news?.file ? (
            <Text allowFontScaling={false} style={[Fonts.textRegular, Fonts.textBold]}>
              {news?.title}
              <View style={[{paddingLeft: 4}]}></View>
              <Icon name="paperclip" size={17} />
            </Text>  
          ) : (
            <Text allowFontScaling={false} style={[Fonts.textRegular, Fonts.textBold]}>
              {news?.title}
            </Text>
          )}
        </View>
        <WebView
          style={{ height: 600 }}
          source={{
            html: `<head><meta name="viewport" content="width=device-width, initial-scale=1.0"></head>
                    ${content}
                    <script>
                    const images = document.querySelectorAll('img');
                    images.forEach((img, index) => {
                      if (!img.hasAttribute('width')) {
                        img.style.width = '${dimension.width - 50}px';
                        img.style.height = 'auto';
                        img.style.objectFit = 'contain';
                      }
                      img.style.marginTop = '12px';
                      img.style.marginLeft = '12px';
                    });
                    </script>
                    `,
          }}
          ref={ref => (webViewRef = ref)}
          javaScriptEnabled={true}
          onMessage={event => {}}
        />
        <View style={[Layout.row, Layout.left, Gutters.smallMargin]}> 
          <Icon name="paperclip" size={14} style={[{color:Colors.grey1}, {marginTop: 5}]} />
          <View style={[{marginLeft: 4}]}></View>
          <Text style={[Fonts.textSmall, {color: 'blue'}, {textDecorationLine: 'underline'}]}
                onPress={() => navigation.navigate(ScreenName.PDF_VIEW, news)}>
            {news?.file_name}
          </Text>
        </View>
      </View>

      <View style={[Gutters.regularVMargin, Layout.center]}>
        <View style={[Layout.rowCenter, Gutters.largeHMargin, Gutters.regularBMargin]}>
          <TouchableOpacity
            style={[
              Common.button.base,
              BorderColors.greyBoder2,
              Gutters.regularRMargin,
              Number(id) === min ? BackgroundColors.grey : BackgroundColors.blue,
            ]}
            disabled={Number(id) === min || attempt == true ? true : false}
            onPress={() => {
              if (!loading && Number(id) !== min) {
                const prevIndex = Number(index) - 1

                setIndex(prevIndex)
                // detail(listID[prevIndex])
              }
            }}>
            <Text allowFontScaling={false} style={[Fonts.textSmall, Fonts.textBold, Fonts.textWhite]}>
              {t('previous')}
            </Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={[
              Common.button.base,
              Gutters.regularLMargin,
              BorderColors.greyBoder2,
              Number(id) == max ? BackgroundColors.grey : BackgroundColors.blue,
            ]}
            disabled={Number(id) == max || attempt == true ? true : false}
            onPress={() => {
              if (!loading && Number(id) !== max) {
                const nextIndex = Number(index) + 1

                setIndex(nextIndex)
                // detail(listID[nextIndex])
              }
            }}>
            <Text allowFontScaling={false} style={[Fonts.textSmall, Fonts.textBold, Fonts.textWhite]}>
              {t('next')}
            </Text>
          </TouchableOpacity>
        </View>
        <View>
          <TouchableOpacity
            onPress={() => navigation.navigate(ScreenName.NEWS)}
            style={[Common.button.base, BorderColors.greyBoder2, BackgroundColors.yellow]}>
            <Text allowFontScaling={false} style={[Fonts.textSmall, Fonts.textBold, Fonts.textWhite]}>
              {t('goToListNews')}
            </Text>
          </TouchableOpacity>
        </View>
      </View>
      <BaseModal isOpen={loading} isLoading={true} />
      <Footer />
    </View>
  )
}

export default NewsDetailContainer
