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
  const PdfView = ({ route }) => {
  const { t } = useTranslation()
  const { Layout, Gutters } = useTheme()
  const pdfUri = Platform.OS === "ios" ? Config.IMAGE_URL + route.params?.file : `https://drive.google.com/viewerng/viewer?embedded=true&url=${Config.IMAGE_URL + route.params?.file}`;
  return route.params?.file ? (
    <View style={Layout.fill}>
      <Header rightIcon isShowBack title={t(route.params?.file_name)} />
      <WebView
        source={{
          uri: `${ pdfUri }`,
          cache: false,
        }}
        style={{ flex: 1, width, height }}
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

export default PdfView
