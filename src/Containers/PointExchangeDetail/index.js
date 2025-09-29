import React, { useState, useEffect } from 'react'

import { Header, Footer, BaseModal } from '@/Components'
import {
  View,
  Text,
  Image,
  StyleSheet,
  ScrollView,
  Alert,
  ActivityIndicator,
  Dimensions,
  TouchableOpacity,
} from 'react-native'
import { useTheme } from '@/Theme'
import { useTranslation } from 'react-i18next'
import { PointExchangeServices } from '../../Services/PointExchangeServices'
import { useNavigation } from '@react-navigation/native'
import LoadingView from '../../Components/loadingModal'
import { Config } from '@/Config'

const PointExchangeDetailContainer = ({ route }) => {
  const { t } = useTranslation()
  const navigation = useNavigation()

  const {
    BackgroundColors,
    Fonts,
    BorderColors,
    MetricsSizes,
    Gutters,
    Images,
    Colors,
    Layout,
  } = useTheme()
  const { width, height } = Dimensions.get('window')
  const styles = StyleSheet.create({
    image: {
      backgroundColor: Colors.white,
      borderRadius: MetricsSizes.tiny,
    },
  })
  const [exchangeDetail, setDetail] = useState([])
  const [loading, setLoading] = useState(true)
  const [loadingExchange, setLoadingExhange] = useState(false)
  const [isOpenConfirm, setIsOpenConfirm] = useState(false)
  const [isSuccess, setSuccess] = useState(false)

  const [messageSuccess, setMessageSuccess] = useState()
  useEffect(() => {
    getDetail()
  }, [])
  const getDetail = async () => {
    await PointExchangeServices.getDetailPointExchange(route.params?.id)
      .then((res) => {
        if (res.success) {
          setDetail(res.data)
          setLoading(false)
        } else {
          Alert.alert(res.message)
        }
      })
      .catch((error) => {
        Alert.alert(error.message)
      })
  }
  const handleExchange = async () => {
    if(loadingExchange) {
      return
    }
    setLoadingExhange(true)
    await PointExchangeServices.exchangePoints(route.params.id)
      .then((res) => {
        if (res.success) {
          console.log('Done exchange!!!!!!')
          setMessageSuccess('successExchangePoint')
        } else {
          // setMessageSuccess('failExchangePoint')
          setMessageSuccess(res.message)
        }
        setLoadingExhange(false)
        setSuccess(true)
      })
      .catch((error) => {
        setLoadingExhange(false)
        Alert.alert(t(error.message))
        // Alert.alert(t('failExchangePoint'))
      })
  }
  const renderLine = () => {
    return (
      <View
        style={[
          Gutters.smallVMargin,
          Gutters.largeTMargin,
          { borderBottomWidth: 2, borderBottomColor: Colors.grey },
        ]}
      />
    )
  }
  return (
    <View style={[Layout.fill, BackgroundColors.white]}>
      <Header
        isShowBack
        title={route.params.product_name}
        rightIcon
        iconName={Images.exchangePoints}
      />
      {/* <Header isShowBack title={t(exchangeDetail?.id)} /> */}
      {loading ? (
        <View style={Layout.fill}>
          <ActivityIndicator size="large" color={Colors.grey1} />
        </View>
      ) : (
        <ScrollView showsVerticalScrollIndicator={false} style={[Layout.fill]}>
          <View
            style={[Gutters.smallMargin, styles.image, BorderColors.greyBoder2]}
          >
            <View style={Gutters.smallMargin}>
              <View style={Gutters.smallBMargin}>
                <Image
                  style={[{ height: height * 0.25 }, Layout.fullWidth]}
                  source={
                    exchangeDetail?.image == null
                      ? Images.defaultImage
                      : {
                          uri: Config.IMAGE_URL + exchangeDetail?.image,
                        }
                  }
                />
              </View>
              <View style={Gutters.smallMargin}>
                <Text allowFontScaling={false} style={Fonts.textRegular}>
                  {t(exchangeDetail?.product_name)}
                </Text>
                <Text allowFontScaling={false}>
                  {t(exchangeDetail?.sub_title)}
                </Text>
                {renderLine()}
                <Text allowFontScaling={false}>
                  {t(exchangeDetail?.description)}
                </Text>
                {renderLine()}
                <Text allowFontScaling={false} style={Fonts.textSmall}>
                  {t('pointExchange')}
                </Text>
                <Text
                  allowFontScaling={false}
                  style={[Gutters.smallMargin, Fonts.textRegular]}
                >
                  {t(exchangeDetail?.exchange_points) + t('point')}
                </Text>
              </View>
            </View>
            <TouchableOpacity
              onPress={() => {
                setIsOpenConfirm(true)
              }}
              style={Gutters.largeTMargin}
            >
              <View
                style={[
                  Layout.center,
                  Gutters.smallPadding,
                  BackgroundColors.blue,
                ]}
              >
                <Text
                  allowFontScaling={false}
                  style={[Fonts.textSmall, Fonts.textWhite, Fonts.textBold]}
                >
                  {t('exchange')}
                </Text>
              </View>
            </TouchableOpacity>
          </View>
        </ScrollView>
      )}
      <Footer />
      {loadingExchange && <LoadingView />}
      <BaseModal
        // isNotification
        isOpen={isOpenConfirm}
        message={t('msgConfirmExchangePoint')}
        onSave={() => {
          setIsOpenConfirm(false)
          handleExchange()
        }}
        onCancel={() => {
          setIsOpenConfirm(false)
        }}
      />
      <BaseModal
        isNotification
        isOpen={isSuccess}
        message={t(`${messageSuccess}`)}
        onSave={() => {
          setSuccess(false)
          navigation.goBack()
        }}
      />
    </View>
  )
}
export default PointExchangeDetailContainer
