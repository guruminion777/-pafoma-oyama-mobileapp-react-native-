import React, { useState, useEffect } from 'react'
import ScreenName from '@/Navigators/Navigators'
import {
  View,
  Text,
  TextInput,
  Image,
  ScrollView,
  TouchableOpacity,
  Keyboard,
  Alert,
  Dimensions,
  Platform,
  KeyboardAvoidingView,
  ActivityIndicator,
} from 'react-native'
import { useTheme } from '@/Theme'
import { useTranslation } from 'react-i18next'
import { Header, Footer, BaseModal } from '@/Components'
import { useNavigation } from '@react-navigation/native'
import { Config } from '../../Config/index'
import { PointServices } from '../../Services/PointServices'
import Styles from '../../Theme/container/CreateSendPoint'
import AnimatedNumbers from 'react-native-animated-numbers'
import { CountUp } from 'use-count-up'
import SelectDropdown from 'react-native-select-dropdown'
import FontAwesome from 'react-native-vector-icons/FontAwesome'
import LoadingView from '../../Components/loadingModal'

const { width, height } = Dimensions.get('window')
const CreateSendPointContainer = ({ route }) => {
  const { userData, type } = route.params

  const { t } = useTranslation()
  const {
    Common,
    Fonts,
    Gutters,
    Layout,
    Colors,
    BackgroundColors,
    Images,
    BorderColors,
  } = useTheme()
  const navigation = useNavigation()
  const styles = Styles(
    Common,
    Fonts,
    Gutters,
    Layout,
    BackgroundColors,
    Images
  )
  const [mypoint, setmyPoint] = useState(0)
  const [point, setPoint] = useState('5')
  const [description, setDescription] = useState('')
  const [icon, setIcon] = useState(1)
  const [loading, setLoading] = useState(true)
  const [messageInvalid, setMessageInvalid] = useState()
  const [isInvalid, setIsInvalid] = useState(false)
  const [isOpenMoDal, setIsOpenMoDal] = useState(false)
  const [isOpenConfirm, setIsOpenConfirm] = useState(false)
  const [attributes, setAttributes] = useState([])
  const [attributesID, AttributesID] = useState()
  const [attributesName, AttributesName] = useState()
  const [loadingSendPoint, setLoadingSendPoint] = useState(false)
  const [isOpenAttributesValidate, setIsOpenAttributesValidate] = useState(false)

  useEffect(() => {
    getPoint()
    getListAttributes()
  }, [])
  const getPoint = async () => {
    await PointServices.getPoint()
      .then((res) => {
        if (res.success) {
          setLoading(false)
          setTimeout(() => {
            setmyPoint(res.data)
          }, 100)
        } else {
        }
      })
      .catch((error) => {
        Alert.alert(error.message)
      })
  }
  const getListAttributes = async () => {
    await PointServices.getListAttributes()
      .then((res) => {
        if (res.success) {
          setLoading(false)
          setAttributes(res.data)
        } else {
        }
      })
      .catch((error) => {
        Alert.alert(error.message)
      })
  }

  const handleSubmit = () => {
    if(loadingSendPoint) {
      return
    }
    setLoadingSendPoint(true)
    const submitData = {
      point: parseInt(point),
      attribute_id: attributesID,
      message: description,
      icon: icon,
      receiver_id: userData.user_id,
    }
    PointServices.sendPoint(submitData)
      .then((res) => {
        if (res.success) {
          setIsOpenMoDal(true)
        } else {
          console.log(res.message)
          setMessageInvalid(
            res.message === '残りポイントは不足です。'
              ? t('notEnoughPoints')
              : res.message
          )
          setIsInvalid(true)
          // Alert.alert(t('notEnoughPoints'))
        }
        setLoadingSendPoint(false)
      })
      .catch((error) => {
        Alert.alert(error.message)
        setLoadingSendPoint(false)
      })
  }

  const IconCustom = ({ iconName, label, iconID }) => (
    <TouchableOpacity onPress={() => setIcon(iconID)}>
      <View style={Layout.center}>
        <Image source={iconName} style={Common.icon} />
        <Text
          allowFontScaling={false}
          style={iconID === icon ? styles.iconSelected : styles.icon}
        >
          {label}
        </Text>
      </View>
    </TouchableOpacity>
  )

  return (
    <View style={[Layout.fill, BackgroundColors.white]}>
      <Header
        isShowBack
        title={t('giveValuePoint')}
        rightIcon
        iconName={Images.point}
      />
      <KeyboardAvoidingView
        // enabled={false}
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        style={Layout.fill}
      >
        <ScrollView>
          {loading ? (
            <ActivityIndicator size="large" color={Colors.grey1} />
          ) : (
            <TouchableOpacity
              onPress={() => Keyboard.dismiss()}
              activeOpacity={1}
            >
              <View style={[Layout.fill]}>
                <View style={[styles.titleContainer]}>
                  <View style={[Layout.row, Layout.alignItemsEnd]}>
                    <Text allowFontScaling={false} style={styles.remainText}>
                      {t('remaining')}
                    </Text>

                    <Text
                      style={[Fonts.textLarge, Fonts.textBlue, Fonts.textBold]}
                    >
                      <CountUp
                        isCounting
                        end={mypoint?.remaining_points ?? 0}
                        duration={0.6}
                      />
                    </Text>
                    {/* <AnimatedNumbers
                      includeComma
                      animationDuration={600}
                      animateToNumber={mypoint?.remaining_points ?? 0}
                      fontStyle={[
                        Fonts.textLarge,
                        Fonts.textBlue,
                        Fonts.textBold,
                      ]}
                    /> */}
                    <Text
                      allowFontScaling={false}
                      style={[styles.unitText, Fonts.textBlue]}
                    >
                      P
                    </Text>
                  </View>
                  <Text allowFontScaling={false} style={Fonts.textTiny}>
                    ({t('maxOfMonth')}: {mypoint?.point_limit ?? 0} )
                  </Text>
                </View>
                <View
                  style={[
                    Layout.fill,
                    Gutters.largeHPadding,
                    Gutters.smallTMargin,
                  ]}
                >
                  <View style={[Layout.row, Layout.rowHCenter]}>
                    <View style={{width: '35%'}}>
                      <Image
                        style={[Common.box100, { borderRadius: 60 }]}
                        source={{ uri: `${Config.IMAGE_URL}${userData.avatar}` }}
                      />
                    </View>
                    <View style={{width: '65%'}}>
                      <Text
                        allowFontScaling={false}
                        style={[
                          Fonts.textRegular,
                          Fonts.textBold,
                          Gutters.regularLMargin,
                          Gutters.smallRMargin,
                        ]}
                      >
                        {`${t('belongs')}：${
                          userData?.store ? userData?.store?.store_name : ''
                        }`}
                      </Text>
                      <Text
                        allowFontScaling={false}
                        style={[
                          Fonts.textRegular,
                          Fonts.textBold,
                          Gutters.regularLMargin,
                          Gutters.smallRMargin,
                        ]}
                      >
                        {userData?.lname + ' ' + userData?.fname}
                      </Text>
                    </View>
                  </View>
                  <View style={Gutters.regularTMargin}>
                    <Text
                      allowFontScaling={false}
                      style={[Fonts.textsmall, Fonts.textBold]}
                    >
                      {t('givePoint')}
                    </Text>
                    <View style={Layout.row}>
                      <TextInput
                        editable={false}
                        allowFontScaling={false}
                        style={[Common.textInput, { width: width * 0.68 }]}
                        onChangeText={setPoint}
                        value={point}
                        keyboardType="numeric"
                      />
                      <View style={styles.pointInputLable}>
                        <Text
                          allowFontScaling={false}
                          style={[Fonts.textsmall, Fonts.textBold]}
                        >
                          {t('point')}
                        </Text>
                      </View>
                    </View>
                  </View>
                  <View style={[Gutters.tinyTMargin, { width: width * 0.68 }]}>
                    <View style={Layout.row}>
                      <Text
                        allowFontScaling={false}
                        style={[
                          Fonts.textsmall,
                          Fonts.textBold,
                          Gutters.smallBMargin,
                        ]}
                      >
                        {t('valueAttribute')}
                      </Text>
                      <Text
                        allowFontScaling={false}
                        style={[
                          Fonts.textsmall,
                          Fonts.textBold,
                          Gutters.smallBMargin,
                          Gutters.smallLMargin,
                          { color: Colors.red2 },
                        ]}
                      >
                        {t('required2')} 
                      </Text>
                    </View>
                    <SelectDropdown
                      allowFontScaling={false}
                      data={attributes}
                      onSelect={(selectedItem) => {
                        AttributesID(selectedItem.id)
                        AttributesName(selectedItem.attribute_name)
                      }}
                      defaultButtonText={t('selectedItem')}
                      buttonTextAfterSelection={() => {
                        // return selectedItem.attribute_name;
                        return attributesName
                      }}
                      rowTextForSelection={(item) => {
                        return item.attribute_name
                      }}
                      buttonStyle={{
                        ...BackgroundColors.white,
                        ...Layout.fullWidth,
                        ...BorderColors.greyBoder2,
                        // ...Common.smallBorderRadius,
                        ...{ borderRadius: 5 },
                      }}
                      buttonTextStyle={{
                        ...Fonts.textSmall,
                        // opacity: 0.6,
                        ...Fonts.textLeft,
                        ...Fonts.textBase,
                      }}
                      renderDropdownIcon={(isOpened) => {
                        return (
                          <FontAwesome
                            name={isOpened ? 'caret-up' : 'caret-down'}
                            color={Colors.grey2}
                            size={18}
                          />
                        )
                      }}
                      dropdownIconPosition={'right'}
                      dropdownStyle={{
                        ...BackgroundColors.white,
                        ...Common.smallBorderRadius,
                      }}
                      rowStyle={BorderColors.greyBorderBottom2}
                      rowTextStyle={{ ...Fonts.textSmall, ...Fonts.textLeft }}
                    />
                  </View>
                  <View style={Gutters.regularTMargin}>
                    <View style={Layout.row}>
                      <Text
                        allowFontScaling={false}
                        style={[Fonts.textsmall, Fonts.textBold]}
                      >
                        {t('description')}
                      </Text>
                      <Text
                        allowFontScaling={false}
                        style={[
                          Fonts.textsmall,
                          Fonts.textBold,
                          Gutters.smallBMargin,
                          Gutters.smallLMargin,
                          { color: Colors.red2 },
                        ]}
                      >
                        {t('required2')} 
                      </Text>
                    </View>
                    <TextInput
                      allowFontScaling={false}
                      style={[Common.textInputMulti]}
                      onChangeText={setDescription}
                      value={description}
                      multiline={true}
                      numberOfLines={4}
                    />
                  </View>
                  <View style={Gutters.smallTMargin}>
                    <Text
                      allowFontScaling={false}
                      style={[Fonts.textsmall, Fonts.textBold]}
                    >
                      {t('stamp')}
                    </Text>
                    <View style={styles.iconWrapper}>
                      <IconCustom
                        iconID={1}
                        iconName={Images.iconSmile1}
                        label={t('icon1Description')}
                      />
                      <IconCustom
                        iconID={2}
                        iconName={Images.iconSmile2}
                        label={t('icon2Description')}
                      />
                      <IconCustom
                        iconID={3}
                        iconName={Images.iconSmile3}
                        label={t('icon3Description')}
                      />
                      <IconCustom
                        iconID={4}
                        iconName={Images.iconSmile4}
                        label={t('icon4Description')}
                      />
                      <IconCustom
                        iconID={5}
                        iconName={Images.iconSmile5}
                        label={t('icon5Description')}
                      />
                    </View>
                  </View>
                  <View style={Gutters.smallTMargin}>
                    <TouchableOpacity
                      style={Layout.fullWidth}
                      onPress={() => {
                        if(attributesID) {
                          setIsOpenConfirm(true)
                        } else {
                          setIsOpenAttributesValidate(true)
                        }
                        
                        // Alert.alert(t('areYouSure'), t(''), [
                        //   {
                        //     text: t('cancel'),
                        //     onPress: () => {},
                        //   },
                        //   {
                        //     text: t('yes'),
                        //     onPress: () => {
                        //       handleSubmit()
                        //     },
                        //   },
                        // ])
                      }}
                    >
                      <View style={[Common.button.base, Gutters.smallVMargin]}>
                        <Text
                          allowFontScaling={false}
                          style={[Fonts.textRegular, Fonts.textWhite]}
                        >
                          {t('send')}
                        </Text>
                      </View>
                    </TouchableOpacity>
                  </View>
                </View>
              </View>
            </TouchableOpacity>
          )}
        </ScrollView>
      </KeyboardAvoidingView>
      <Footer />
      {loadingSendPoint && <LoadingView />}
      <BaseModal
        isOpen={isOpenMoDal}
        message={t('iSentIt')}
        onSave={() => {
          setIsOpenMoDal(false)
          type == 1
            ? navigation.navigate(ScreenName.MYPOINT)
            : navigation.goBack()
          setPoint('')
          setDescription('')
          setIcon(1)
        }}
        textCancel={t('backToTOP')}
        onCancel={() => {
          setIsOpenConfirm(false)
          navigation.navigate(ScreenName.HOME)
          setPoint('')
          setDescription('')
          setIcon(1)
        }}
      />
      <BaseModal
        // isNotification
        isOpen={isOpenConfirm}
        message={t('areYouSure')}
        onSave={() => {
          setIsOpenConfirm(false)
          handleSubmit()
        }}
        onCancel={() => {
          setIsOpenConfirm(false)
        }}
      />
      <BaseModal
        isNotification
        isOpen={isInvalid}
        message={messageInvalid}
        onSave={() => {
          setIsInvalid(false)
        }}
      />
      <BaseModal
        isNotification
        isOpen={isOpenAttributesValidate}
        message={t('isAttribute')}
        onSave={() => {
          setIsOpenAttributesValidate(false)
        }}
      />
    </View>
  )
}

export default CreateSendPointContainer
