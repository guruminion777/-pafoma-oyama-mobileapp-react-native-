import React from 'react'
import {
  View,
  Image,
  Dimensions,
  StyleSheet,
  TouchableOpacity,
  Text,
} from 'react-native'
import { useTheme } from '@/Theme'
import { useTranslation } from 'react-i18next'
import moment from 'moment'
import { Config } from '@/Config'

const ListPostHistoryItem = ({ listPostHistoryItem, onPress }) => {
  const {
    BackgroundColors,
    MetricsSizes,
    Fonts,
    FontSize,
    BorderColors,
    Layout,
    Colors,
    Common,
    Gutters,
  } = useTheme()
  const { t } = useTranslation()
  const { width, height } = Dimensions.get('window')
  const styles = StyleSheet.create({
    status: {
      borderRadius: FontSize.regular,
      alignItems: 'center',
      justifyContent: 'center',
      padding: MetricsSizes.tiny,
    },
  })
  const CheckStatus = () => {
    switch (listPostHistoryItem.status) {
      case '検討中':
        return (
          <View
            style={[Layout.halfWidth, styles.status, BackgroundColors.blue]}
          >
            <Text allowFontScaling={false} style={Fonts.textWhite}>
              {t('underReview')}
            </Text>
          </View>
        )
      case '採用済み':
        return (
          <View
            style={[Layout.halfWidth, styles.status, BackgroundColors.orange1]}
          >
            <Text allowFontScaling={false} style={Fonts.textWhite}>
              {t('received')}
            </Text>
          </View>
        )
      case '採用見送り':
        return (
          <View
            style={[[Layout.halfWidth, styles.status, BackgroundColors.grey1]]}
          >
            <Text allowFontScaling={false} style={Fonts.textWhite}>
              {t('dontAccept')}
            </Text>
          </View>
        )
    }
  }
  return (
    <View
      style={[
        BorderColors.greyBoder2,
        BackgroundColors.white,
        Gutters.smallMargin,
        { borderRadius: MetricsSizes.small },
      ]}
    >
      <TouchableOpacity onPress={onPress}>
        <View style={Layout.row}>
          <View style={[Layout.row, Layout.fill, Layout.justifyContentBetween]}>
            <View style={[Layout.fullWidth, Gutters.regularPadding]}>
              <CheckStatus />
              <View style={[Gutters.smallTMargin, Layout.row]}>
                <Text allowFontScaling={false}>
                  {t('postDate') +
                    ':  ' +
                    t(
                      moment(listPostHistoryItem.posted_date).format(
                        'YYYY.MM.DD HH'
                      )
                    )}
                </Text>
                <Text allowFontScaling={false}>
                  {':' +
                    t(moment(listPostHistoryItem.posted_date).format('mm'))}
                </Text>
              </View>
              <Text
                allowFontScaling={false}
                style={Gutters.smallTMargin}
                // numberOfLines={5}
              >
                {t('postContent') +
                  ':  ' +
                  t(listPostHistoryItem.comment_content)}
              </Text>
              {listPostHistoryItem.image ? 
                <View style={[Layout.center, Gutters.smallTMargin]}>
                  <Image
                    style={[
                      {
                          width: '100%',
                          height: undefined,
                          aspectRatio: 1,
                          resizeMode: 'contain' 
                      },
                      Common.tinyBorderRadius,
                    ]}
                    source={{ uri: Config.IMAGE_URL + listPostHistoryItem.image }}
                  />
                </View>
              : null }
              {listPostHistoryItem.point != null ?
                <View style={Gutters.smallTMargin}>
                  <Text allowFontScaling={false}>
                      {t('grandPoint') + ':  ' + t(listPostHistoryItem.point)}
                  </Text>
                </View>
              : null }
              <View style={Gutters.smallTMargin}>
                <Text
                  allowFontScaling={false}
                  numberOfLines={5}
                >
                  {t('reply') + ':  ' + t(listPostHistoryItem.reply_content)}
                </Text>
              </View>
            </View>
          </View>
        </View>
      </TouchableOpacity>
      {listPostHistoryItem.is_read === 0 && 
      <View style={[Common.redDotOpinionHisotry, BackgroundColors.orange]} />
      }
    </View>
  )
}
export default ListPostHistoryItem
