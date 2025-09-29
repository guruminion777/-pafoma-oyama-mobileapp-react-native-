import React from 'react'
import { Header } from '@/Components'
import { Text } from 'react-native'
import { useTranslation } from 'react-i18next'
import YoutubePlayer from 'react-native-youtube-iframe'
import { useTheme } from '@/Theme'
import { Config } from '@/Config'
import { View, Dimensions } from 'react-native'
import { WebView } from 'react-native-webview'
const { width, height } = Dimensions.get('window')
const splitURL = text => {
  if (String(text).includes('youtube.com/shorts')) {
    const regex = /\/shorts\/([a-zA-Z0-9_-]+)/
    const match = text.match(regex)
    if (match && match.length > 1) {
      const shortsId = match[1]
      console.log('Shorts ID:', shortsId)
      return shortsId
    }
  }
  var newText = text
  if (String(newText).includes('?si=')) {
    const regex =
      /(?:youtu\.be\/|youtube\.com(?:\/embed\/|\/v\/|\/watch\?v=|\/user\/\S+|\/ytscreeningroom\?v=|\/sandalsResorts#\w\/\w\/.*\/))([^\/&]{10,11})/

    const match = text.match(regex)

    if (match && match.length > 1) {
      const shortsId = match[1]
      console.log('Shorts ID:', shortsId)
      return shortsId
    }
  }
  const urlText = newText.split('/')[newText.split('/').length - 1].split('&')[0].split('=')[
    newText.split('/')[newText.split('/').length - 1].split('&')[0].split('=').length - 1
  ]
  console.log('sau khi split:::', urlText)
  return urlText
}
  const PlayVideo = ({ route }) => {
  const { t } = useTranslation()
  const { Layout, Gutters } = useTheme()
  const pdfUri = Platform.OS === "ios" ? Config.IMAGE_URL + route.params?.file : `https://drive.google.com/viewerng/viewer?embedded=true&url=${Config.IMAGE_URL + route.params?.file}`;
  return route.params?.file ? (
    <View style={Layout.fill}>
      <Header rightIcon isShowBack title={t(route.params?.sub_title)} />
      <WebView
        source={{
          uri: `${ pdfUri }`,
          cache: true,
        }}
        style={{ flex: 1, width, height }}
      />
    </View>
  ) : route.params?.external_url ? (
    <View style={Layout.fill}>
      <Header rightIcon isShowBack title={t(route.params?.sub_title)} />
      <YoutubePlayer
        webViewStyle={{ top: height * 0.3 }}
        height={height}
        play={true}
        videoId={splitURL(route.params?.external_url)}
      />
    </View>
  ) : (
    <View style={[Layout.center, Gutters.smallPadding]}>
      <Header rightIcon isShowBack title={t(route.params?.sub_title)} />
      <View style={[Layout.center, Gutters.smallPadding]}>
        <Text allowFontScaling={false} style={[Fonts.textSmall, Gutters.smallPadding]}>
          {t('noFile')}
        </Text>
      </View>
    </View>
  )
}

export default PlayVideo
