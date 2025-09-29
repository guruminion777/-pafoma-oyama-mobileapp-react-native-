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
import { Config } from '@/Config'
const ListPointExchangeItem = ({ myPoint, listPointExchangeItem, onPress }) => {
  const {
    Fonts,
    BackgroundColors,
    Common,
    BorderColors,
    Images,
    Layout,
    Colors,
    Gutters,
  } = useTheme()
  const { t } = useTranslation()
  const { width, height } = Dimensions.get('window')
  const styles = StyleSheet.create({
    button: {
      alignItems: 'center',
      justifyContent: 'center',
      flexDirection: 'row',
    },
    image: {
      height: height * 0.13,
      borderBottomLeftRadius: 10,
      borderTopLeftRadius: 10,
      width: width * 0.2,
    },
    point: {
      bottom: -1.5,
      right: 0,
      fontSize: 16,
      color: Colors.white,
      fontWeight: 'bold',
    },
  })
  return (
    <TouchableOpacity
      disabled={listPointExchangeItem.inventory != 0 ? false : true}
      onPress={onPress}
    >
      <View
        style={[
          Layout.row,
          BackgroundColors.white,
          Gutters.smallMargin,
          Common.smallBorderRadius,
        ]}
      >
        <View style={Layout.center}>
          <Image
            style={styles.image}
            source={
              listPointExchangeItem?.image == null
                ? Images.defaultImage
                : {
                    uri: Config.IMAGE_URL + listPointExchangeItem?.image,
                  }
            }
          />
        </View>
        <View style={[Layout.row, Layout.fill, Layout.justifyContentBetween]}>
          <View style={{ width: width * 0.45 }}>
            <View style={Gutters.smallMargin}>
              <Text
                allowFontScaling={false}
                style={[Fonts.textBold, Fonts.textSmall, Gutters.smallVMargin]}
              >
                {t(listPointExchangeItem.product_name)}
              </Text>
            </View>
            <Text
              allowFontScaling={false}
              style={[
                Gutters.smallVMargin,
                Fonts.textTiny,
                Gutters.smallHPadding,
              ]}
              numberOfLines={2}
            >
              {t(listPointExchangeItem.sub_title)}
            </Text>
          </View>
          <View style={{ width: width * 0.25 }}>
            <View
              style={[
                listPointExchangeItem.inventory != 0
                  ? BackgroundColors.blue
                  : BackgroundColors.grey,
                Layout.rowCenter,
                Gutters.smallMargin,
                Common.smallBorderRadius,
              ]}
            >
              <Text
                allowFontScaling={false}
                style={[
                  Fonts.textBold,
                  Fonts.textRegular,
                  Fonts.textWhite,
                  Gutters.smallVMargin,
                ]}
              >
                {t(listPointExchangeItem.exchange_points)}
              </Text>
              <Text allowFontScaling={false} style={styles.point}>
                P
              </Text>
            </View>
            <Text
              allowFontScaling={false}
              style={[Gutters.smallHPadding, { color: Colors.blue }]}
              numberOfLines={2}
            >
              {myPoint < listPointExchangeItem.exchange_points &&
              listPointExchangeItem.inventory == 0
                ? '  在庫なし'
                : myPoint < listPointExchangeItem.exchange_points
                ? ' ポイントが足りません'
                : listPointExchangeItem.inventory == 0
                ? '  在庫なし'
                : t('exchange') + '>'}
            </Text>
            {/* {listPointExchangeItem.inventory == 0 && (
              <Text
                allowFontScaling={false}
                style={[Gutters.smallHPadding, { color: Colors.blue }]}
                numberOfLines={1}
              >
                {t('exchange') + '>'}
              </Text>
            )} */}
          </View>
        </View>
      </View>
    </TouchableOpacity>
  )
}
export default ListPointExchangeItem
