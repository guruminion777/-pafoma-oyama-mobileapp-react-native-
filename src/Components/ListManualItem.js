import React from 'react'
import { View, Image, StyleSheet, Dimensions, TouchableOpacity, Text } from 'react-native'
import { useTheme } from '@/Theme'
import { useTranslation } from 'react-i18next'
import { Thumbnail } from 'react-native-thumbnail-video'
import { MetricsSizes } from '../Theme/Variables'
import { Config } from '@/Config'
import FastImage from 'react-native-fast-image';

const ListManualItem = ({ listManualItem, onPress }) => {
  const { Common, BackgroundColors, BorderColors, Images, Fonts, Layout, Colors, Gutters } = useTheme()
  const { t } = useTranslation()
  const { width, height } = Dimensions.get('window')
  const styles = StyleSheet.create({
    status: {
      backgroundColor: Number(listManualItem?.status) === 1 ? Colors.grey : Colors.pink3,
      paddingHorizontal: MetricsSizes.small,
      paddingVertical: MetricsSizes.large,
    },
  })

  async function checkIfFileExists(url) {
    try {
      const response = await fetch(url, { method: 'HEAD' });
      return response.ok; // returns true if status is 2xx
    } catch (error) {
      console.log('Error checking file existence:', error);
      return false;
    }
  }
  console.log(listManualItem?.is_thumbnail)

  return (
    <View style={[Gutters.smallMargin, Common.smallBorderRadius, BorderColors.greyBoder2]}>
      <TouchableOpacity onPress={onPress}>
        <View style={[Layout.row, { minHeight: 115, position: 'relative' }]}>
          <View style={[styles.status, { borderTopLeftRadius: 5, borderBottomLeftRadius: 5 }, Layout.center]}>
            <Text
              allowFontScaling={false}
              style={[
                Fonts.textSmall,
                {
                  color: Number(listManualItem?.status) === 1 ? Colors.text : Colors.red3,
                },
              ]}>
              {Number(listManualItem?.status) === 1 ? t('viewed') : t('unViewed')}
            </Text>
          </View>
          {listManualItem?.is_thumbnail ? 
            <View
              style={[
                Layout.center,
                Gutters.smallMargin,
                {
                  borderRadius: 5,
                  overflow: 'hidden',
                },
              ]}>
              <Image
                style={[{ aspectRatio: 1, width: width * 0.19 }]}
                source={{ uri:Config.IMAGE_URL + listManualItem?.thumbnail }}
                resizeMode="contain"
              />
            </View>
             : null
          }          
          {!listManualItem?.is_thumbnail && listManualItem?.file && (
            <View style={[{ borderRadius: MetricsSizes.tiny }, BorderColors.greyBoder2, Gutters.smallMargin]}>
              <Image
                style={[{ height: height * 0.1, width: width * 0.19 }]}
                source={Images.pdf}
                tintColor={Colors.grey}
              />
            </View>
          )}
          {!listManualItem?.is_thumbnail && listManualItem?.external_url && !listManualItem?.file && (
            <View
              style={[
                Gutters.smallMargin,
                {
                  borderRadius: 5,
                  overflow: 'hidden',
                },
              ]}>
              <Thumbnail
                type={['maximum']}
                url={listManualItem?.external_url}
                onPress={onPress}
                showPlayIcon={false}
                imageWidth={width * 0.2}
                imageHeight={height * 0.11}
                imageStyle={{ resizeMode: 'contain' }}
              />
            </View>
          )}
          <View style={[Layout.fill]}>
            <View
              style={[
                { width: width * 0.48, marginVertical: 10 },
                Layout.center,
                BackgroundColors.blue,
                Common.smallBorderRadius,
              ]}>
              <Text
                allowFontScaling={false}
                numberOfLines={1}
                style={[Fonts.textSmall, Gutters.tinyVMargin, Fonts.textWhite]}>
                {listManualItem?.external_url && !listManualItem?.file && listManualItem?.name}
                {!(listManualItem?.external_url && !listManualItem?.file) && listManualItem?.name}
              </Text>
            </View>
            <View style={Layout.fill}>
              <Text allowFontScaling={false} style={[{fontSize: 13}]} numberOfLines={2}>
                {t(listManualItem?.sub_title)}
              </Text>
              <Text
                style={[{fontSize: 11, position: 'absolute', bottom: 10, right: 10}]}
              >{t(listManualItem.category?.name)}
              
              </Text>
            </View>
          </View>
        </View>
      </TouchableOpacity>
    </View>
  )
}

export default ListManualItem
