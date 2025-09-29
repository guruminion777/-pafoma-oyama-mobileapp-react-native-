import React, { useState, useEffect } from 'react'
import {
  View,
  Text,
  TextInput,
  KeyboardAvoidingView,
  TouchableOpacity,
  Image,
  ScrollView,
  Alert,
  Dimensions,
  Platform,
  Linking,
} from 'react-native'
import { useTheme } from '@/Theme'
import { useTranslation } from 'react-i18next'
import { useNavigation } from '@react-navigation/native'
import { Header, Footer, BaseModal } from '@/Components'
import { Config } from '../../Config/index'
import Styles from '../../Theme/container/EditProfile'
import DatePicker from 'react-native-date-picker'
import Fontisto from 'react-native-vector-icons/Fontisto'
import Ionicons from 'react-native-vector-icons/Ionicons'
import moment from 'moment/moment'
import ActionSheet, { SheetManager } from 'react-native-actions-sheet'
import { launchCamera, launchImageLibrary } from 'react-native-image-picker'
import LoadingView from '../../Components/loadingModal'
import { UserServices } from '../../Services/UserServices'
import ScreenName from '@/Navigators/Navigators'
import { PERMISSIONS, request } from 'react-native-permissions'

const { width } = Dimensions.get('window')
const EditInfomationContainer = () => {
  const { t } = useTranslation()
  const { Common, Fonts, Gutters, Layout, BackgroundColors, Colors, Images, BorderColors } = useTheme()
  const styles = Styles(Common, Fonts, Gutters, Layout, Images, Colors, BackgroundColors, BorderColors)
  const navigation = useNavigation()
  const [loading, setLoading] = useState(true)
  const [firstKanji, setFirstKanji] = useState('')
  const [lastKanji, setLastKanji] = useState('')
  const [firstGana, setFirstGana] = useState('')
  const [lastGana, setLastGana] = useState('')
  const [phoneNumber, setPhoneNumber] = useState('')
  const [director, setDirector] = useState('')
  const [dateOfBirth, setDateOfBirth] = useState('')
  const [birthdayEditable, setBirthdayEditable] = useState(true)
  const [email, setEmail] = useState('')
  const [image, setImage] = useState('')
  const [hobby, setHobby] = useState('')
  const [qualification, setQualification] = useState('')
  const [password, setPassword] = useState('')
  const [passwordConfirm, setPasswordConfirm] = useState('')
  const [passwordVisible, setPasswordVisible] = useState(true)
  const [oldData, setOldData] = useState()
  const [loadingImage, setLoadingImage] = useState(false)
  const [over10240, setOver10240] = useState(false)
  const [openDate, setOpenDate] = useState(false)
  const [isOpenConfirm, setIsOpenConfirm] = useState(false)
  const [isSuccess, setSuccess] = useState(false)
  const [messageSuccess, setMessageSuccess] = useState()

  const openGallery = () => {
    let options = {
      options: {
        path: 'images',
        mediaType: 'photo',
      },
      includeBase64: true,
    }
    launchImageLibrary(options, response => {
      if (response.didCancel) {
        console.log('Cancel')
      } else if (response.error) {
        if (response.errorCode === 'permission') {
          request([Platform.OS === 'ios' ? PERMISSIONS.IOS.PHOTO_LIBRARY : PERMISSIONS.ANDROID.READ_MEDIA_IMAGES]).then(
            status => {
              if (status === 'granted') {
                openCamera()
              }
            }
          )
        }
      } else {
        const assets = response
        setLoadingImage(true)

        const data = new FormData()

        data.append('image', {
          type: 'image/jpg',
          uri: assets.assets[0].uri,
          name: assets.assets[0].fileName,
        })

        if (assets.assets[0].fileSize < 10000000) {
          setImage(data)
          UserServices.uploadImageAvatar(data)
            .then(response => {
              if (response.success) {
                setImage(response.data)
                setLoadingImage(false)
                SheetManager.hide('selectImage')
              } else {
                setOver10240(true)
              }
            })
            .catch(error => {
              Alert.alert(error.message)
            })
        } else {
          setOver10240(true)
          setLoadingImage(false)
          console.log('LỖI:::::')
          // SheetManager.hide('selectImage')
        }
      }
    })
  }

  const openCamera = async () => {
    if (Platform.OS === 'ios') {
      const granted = await request(PERMISSIONS.IOS.CAMERA)
      if (granted === 'blocked') {
        Linking.openSettings()
        return
      }
    }
    let options = {
      storageOption: {
        path: 'images',
        mediaType: 'photo',
      },
      includeBase64: true,
    }
    launchCamera(options, response => {
      console.log(response)
      if (response.didCancel) {
        console.log('Cancel')
      } else if (response.errorCode) {
        console.log(response.errorCode)
        if (response.errorCode === 'permission' || response.errorCode === 'others') {
          request(Platform.OS === 'ios' ? PERMISSIONS.IOS.CAMERA : PERMISSIONS.ANDROID.CAMERA).then(status => {
            if (status === 'granted') {
              openCamera()
            }
          })
        }
      } else {
        const { assets } = response
        setLoadingImage(true)
        const data = new FormData()
        data.append('image', {
          type: 'image/jpg',
          uri: assets[0].uri,
          name: assets[0].fileName,
        })
        if (assets[0].fileSize < 10400000) {
          setImage(data)
          UserServices.uploadImageAvatar(data)
            .then(response => {
              if (response.success) {
                setLoadingImage(false)
                console.log('IMAGE PATH:', response.data)
                setImage(response.data)
                SheetManager.hide('selectImage')
              } else {
                setOver10240(true)
              }
            })
            .catch(error => {
              Alert.alert(error.message)
            })
        } else {
          setOver10240(true)
          setLoadingImage(false)
          console.log('LỖI:::::')
          // SheetManager.hide('selectImage')
        }
      }
    })
  }

  useEffect(() => {
    getUserProfile()
  }, [])

  const updateUserProfile = async () => {
    var err = ''
    // if (phoneNumber.replace(/-/g, '').length < 10) {
    //   err = t('incorrectPhoneNumber')
    // } else if (phoneNumber.replace(/-/g, '').length > 11) {
    //   err = t('incorrectPhoneNumber')
    // }
    if (err === '') {
      const data = {
        fname: firstKanji,
        lname: lastKanji,
        fname_ruby: firstGana,
        lname_ruby: lastGana,
        birthday: dateOfBirth,
        tel: phoneNumber,
        position: director,
        hobby: hobby,
        qualified: qualification,
        email: email == oldData.email ? '' : email,
        password: password,
        password_confirmation: passwordConfirm,
        avatar: image,
      }
      setLoading(true)
      await UserServices.updateUserProfile(data)
        .then(res => {
          if (res.success) {
            setMessageSuccess(res.message)
            setLoading(false)
            setSuccess(true)
          } else {
            setMessageSuccess(res.message)
            setLoading(false)
            setSuccess(true)
          }
        })
        .catch(error => {
          setLoading(false)
          Alert.alert(error.message)
        })
      // await setLoading(false)
    } else {
      setMessageSuccess(err)
      setSuccess(true)
      setLoading(false)
    }
  }

  const getUserProfile = async () => {
    setLoading(true)
    await UserServices.getUserProfile()
      .then(res => {
        if (res.success) {
          setFirstKanji(res.data?.staff_info?.fname)
          setLastKanji(res.data?.staff_info?.lname)
          setFirstGana(res.data?.staff_info?.fname_ruby)
          setLastGana(res.data?.staff_info?.lname_ruby)
          setPhoneNumber(res.data?.staff_info?.tel ?? '')
          setDirector(res.data?.staff_info?.position ?? '')
          setDateOfBirth(res.data?.staff_info?.birthday)
          setBirthdayEditable(!!res.data?.staff_info?.birthday)
          setQualification(res.data?.staff_info?.qualified)
          setEmail(res.data?.email)
          setHobby(res.data?.staff_info?.hobby ?? '')
          setQualification(res.data?.staff_info.qualified ?? '')
          setImage(res.data?.staff_info?.avatar)
          setOldData(res.data)
          setLoading(false)
        }
      })
      .catch(error => {
        Alert.alert(error.message)
      })
  }

  return (
    <View style={[Layout.fill, BackgroundColors.white]}>
      <Header isShowBack title={t('editInfo')} rightIcon avataIcon="https://i.stack.imgur.com/l60Hf.png" />
      <KeyboardAvoidingView
        enabled={true}
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        style={[Layout.fill, Gutters.largerBPadding]}>
        <View style={[Layout.fill, BackgroundColors.white, Gutters.largerBPadding]}>
          <ScrollView>
            <View style={[Gutters.smallPadding, BackgroundColors.white, Gutters.largerBPadding]}>
              <View style={Layout.sizedBox10} />
              <View style={[Layout.center]}>
                <Image style={styles.avatar} source={{ uri: `${Config.IMAGE_URL}${image}` }} />
              </View>
              <View style={Layout.sizedBox20} />
              <View style={[Layout.rowCenter, Layout.justifyContentAround]}>
                <TouchableOpacity
                  onPress={() => {
                    SheetManager.show('selectImage')
                  }}
                  style={styles.btnEdit1}>
                  <Text allowFontScaling={false} numberOfLines={1} style={[Fonts.textSmall, Fonts.textBold, 
                        {
                            color: Colors.white,
                        },]}>
                    {t('changeImage')}
                  </Text>
                </TouchableOpacity>
              </View>
              <View style={Layout.sizedBox10} />
            </View>
            <View style={[Gutters.regularHPadding]}>
              <View style={Layout.sizedBox10} />
              {/* <Text allowFontScaling={false} style={Fonts.textRegular}>
              氏名
             </Text> */}
              <View style={[Layout.row, Layout.justifyContentBetween]}>
                <View>
                  <Text allowFontScaling={false} style={Fonts.textRegular}>
                    {t('lname1')}
                  </Text>
                  <TextInput
                    allowFontScaling={false}
                    style={[Common.textInput, { width: width * 0.43 }]}
                    onChangeText={setLastKanji}
                    value={lastKanji}
                    keyboardType="default"
                  />
                </View>
                <View>
                  <Text allowFontScaling={false} style={Fonts.textRegular}>
                    {t('fname1')}
                  </Text>
                  <TextInput
                    allowFontScaling={false}
                    style={[Common.textInput, { width: width * 0.43 }]}
                    onChangeText={setFirstKanji}
                    value={firstKanji}
                    keyboardType="default"
                  />
                </View>
              </View>

              {/* <Text allowFontScaling={false} style={Fonts.textRegular}>
              フリガナ
             </Text> */}
              <View style={[Layout.row, Layout.justifyContentBetween]}>
                <View>
                  <Text allowFontScaling={false} style={Fonts.textRegular}>
                    {t('lname2')}
                  </Text>
                  <TextInput
                    allowFontScaling={false}
                    style={[Common.textInput, { width: width * 0.43 }]}
                    onChangeText={setLastGana}
                    value={lastGana}
                    keyboardType="default"
                  />
                </View>
                <View>
                  <Text allowFontScaling={false} style={Fonts.textRegular}>
                    {t('fname2')}
                  </Text>
                  <TextInput
                    allowFontScaling={false}
                    style={[Common.textInput, { width: width * 0.43 }]}
                    onChangeText={setFirstGana}
                    value={firstGana}
                    keyboardType="default"
                  />
                </View>
              </View>
              <Text allowFontScaling={false} style={Fonts.textRegular}>
                {t('dateOfBirth')}
              </Text>
              <View style={[Layout.rowHCenter]}>
                <TextInput
                  allowFontScaling={false}
                  editable={!birthdayEditable}
                  style={[Common.textInput, { width: width * 0.43 }]}
                  onChangeText={setDateOfBirth}
                  value={dateOfBirth}
                  keyboardType="default"
                />
                <TouchableOpacity
                  onPress={() => {
                    !birthdayEditable && setOpenDate(true)
                  }}>
                  <Fontisto style={Gutters.smallLMargin} name="date" size={45} color={Colors.grey1} />
                </TouchableOpacity>
              </View>

              <DatePicker
                title={t('dateOfBirth')}
                cancelText={t('cancel')}
                confirmText={t('confirm')}
                modal
                open={openDate}
                date={new Date()}
                locale="ja-JP"
                textColor={Colors.grey2}
                androidVariant="iosClone"
                minuteInterval={15}
                onConfirm={date => {
                  setOpenDate(false)
                  setDateOfBirth(moment(date).format('YYYY-MM-DD'))
                }}
                onCancel={date => {
                  setOpenDate(false)
                }}
                mode={'date'}
              />

              <Text allowFontScaling={false} style={Fonts.textRegular}>
                {t('emailAddress')}
              </Text>
              <TextInput
                allowFontScaling={false}
                style={[Common.textInput]}
                onChangeText={setEmail}
                value={email}
                keyboardType="default"
              />
              <Text allowFontScaling={false} style={Fonts.textRegular}>
                {t('phoneNumber')}
              </Text>
              <TextInput
                allowFontScaling={false}
                style={[Common.textInput]}
                onChangeText={setPhoneNumber}
                value={phoneNumber}
                keyboardType="numeric"
              />
              <Text allowFontScaling={false} style={Fonts.textRegular}>
                {t('hobby')}
              </Text>
              <TextInput
                allowFontScaling={false}
                style={[Common.textInputMulti]}
                onChangeText={setHobby}
                value={hobby}
                multiline={true}
                numberOfLines={4}
              />
              <Text allowFontScaling={false} style={Fonts.textRegular}>
                {t('qualification')}
              </Text>
              <TextInput
                allowFontScaling={false}
                style={[Common.textInput]}
                onChangeText={setQualification}
                value={qualification}
              />
              <Text allowFontScaling={false} style={Fonts.textRegular}>
                {t('password')}
              </Text>
              <Text allowFontScaling={false} style={Fonts.textSmall}>
                ※英大文字・英小文字・数字それぞれを最低1文字ずつ含む必要があります
              </Text>
              <View style={[Common.textInput, Layout.rowCenter, Layout.justifyContentAround]}>
                <TextInput
                  allowFontScaling={false}
                  style={[Fonts.textBase, { width: '90%' }]}
                  value={password}
                  onChangeText={setPassword}
                  secureTextEntry={passwordVisible}
                />
                <TouchableOpacity
                  onPress={() => {
                    setPasswordVisible(!passwordVisible)
                  }}>
                  <Ionicons name={passwordVisible ? 'eye-off-outline' : 'eye-outline'} size={28} color={Colors.grey1} />
                </TouchableOpacity>
              </View>
              <Text allowFontScaling={false} style={Fonts.textRegular}>
                {t('passwordConfirm')}
              </Text>
              <View style={[Common.textInput, Layout.rowCenter, Layout.justifyContentAround]}>
                <TextInput
                  allowFontScaling={false}
                  style={[Fonts.textBase, { width: '90%' }]}
                  // maxLength={40}
                  value={passwordConfirm}
                  onChangeText={setPasswordConfirm}
                  secureTextEntry={passwordVisible}
                />
                <TouchableOpacity
                  onPress={() => {
                    setPasswordVisible(!passwordVisible)
                  }}>
                  <Ionicons name={passwordVisible ? 'eye-off-outline' : 'eye-outline'} size={28} color={Colors.grey1} />
                </TouchableOpacity>
              </View>

              <View style={Layout.sizedBox20} />
              <View style={[Layout.center, Gutters.smallHPadding]}>
                <TouchableOpacity style={styles.btnSave1} onPress={() => setIsOpenConfirm(true)}>
                  <Text allowFontScaling={false} numberOfLines={1} style={[Fonts.textSmall, Fonts.textBold, {
                            color: Colors.white,
                        },]}>
                    {t('saveBtn')}
                  </Text>
                </TouchableOpacity>
              </View>

              <View style={{ height: 280 }} />
            </View>
          </ScrollView>
          <ActionSheet overlayColor={Colors.transparent} id="selectImage">
            <View style={[Gutters.largeVPadding, Gutters.smallHMargin]}>
              <TouchableOpacity
                onPress={() => {
                  openGallery()
                }}>
                <View style={[Gutters.smallPadding, BorderColors.grey2Boder2, Common.smallBorderRadius]}>
                  <Text allowFontScaling={false} style={Gutters.tinyVPadding}>
                    {t('library')}
                  </Text>
                </View>
              </TouchableOpacity>
              <TouchableOpacity
                onPress={() => {
                  openCamera()
                }}>
                <View
                  style={[Gutters.smallTMargin, Gutters.smallPadding, BorderColors.grey2Boder2, { borderRadius: 10 }]}>
                  <Text allowFontScaling={false} style={Gutters.tinyVPadding}>
                    {t('camera')}
                  </Text>
                </View>
              </TouchableOpacity>
              <TouchableOpacity
                onPress={() => {
                  SheetManager.hide('selectImage')
                }}>
                <View
                  style={[Gutters.smallTMargin, Gutters.smallPadding, BorderColors.grey2Boder2, { borderRadius: 10 }]}>
                  <Text allowFontScaling={false} style={Gutters.tinyVPadding}>
                    {t('cancel')}
                  </Text>
                </View>
              </TouchableOpacity>
            </View>
            <BaseModal
              isNotification
              isOpen={over10240}
              message={t('imageNoLargerThan10240')}
              onSave={() => {
                setOver10240(false)
                setLoadingImage(false)
              }}
            />
          </ActionSheet>
          {/* <BaseModal isOpen={loading} isLoading={true} /> */}
          {loadingImage && <LoadingView indicatorColor={Colors.blue2} />}
          {loading && <LoadingView indicatorColor={Colors.blue2} />}

          <BaseModal
            isNotification
            isOpen={isSuccess}
            message={t(`${messageSuccess}`)}
            onSave={() => {
              setSuccess(false)
              navigation.navigate(ScreenName.MY_PAGE)
            }}
          />

          <BaseModal
            // isNotification
            isOpen={isOpenConfirm}
            message={t('doYouWantToUpdate')}
            onSave={() => {
              setIsOpenConfirm(false)
              setLoading(true)
              updateUserProfile()
            }}
            onCancel={() => {
              setIsOpenConfirm(false)
            }}
          />
        </View>
      </KeyboardAvoidingView>

      <Footer />
    </View>
  )
}

export default EditInfomationContainer
