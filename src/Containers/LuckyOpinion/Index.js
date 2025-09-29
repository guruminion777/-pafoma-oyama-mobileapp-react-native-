import React, { useState, useEffect, useRef } from 'react'
import { Header, Footer, RenderUnderLine, BaseModal } from '@/Components'
import {
  View,
  Text,
  ScrollView,
  TextInput,
  Dimensions,
  Image,
  Alert,
  KeyboardAvoidingView,
  ActivityIndicator,
  TouchableOpacity,
  Linking,
} from 'react-native'
import SelectDropdown from 'react-native-select-dropdown'
import FontAwesome from 'react-native-vector-icons/FontAwesome'
import { launchCamera, launchImageLibrary } from 'react-native-image-picker'

import ActionSheet, { SheetManager } from 'react-native-actions-sheet'
import { useTheme } from '@/Theme'
import { useNavigation } from '@react-navigation/native'
import { useTranslation } from 'react-i18next'
import { OpinionServices } from '@/Services/OpinionServices'
import LoadingView from '../../Components/loadingModal'
import { PERMISSIONS, request } from 'react-native-permissions'

const { width, height } = Dimensions.get('window')
const LuckyOpinionContainer = () => {
  const { t } = useTranslation()

  const navigation = useNavigation()
  const {
    Common,
    Fonts,
    Gutters,
    Colors,
    BorderColors,
    BackgroundColors,
    Layout,
    Images,
  } = useTheme()
  const [imageUri, setimageUri] = useState()
  const [formdataImage, setFormData] = useState()
  const [posted, setPost] = useState([])
  const [attributes, setAttributes] = useState([])
  const [loading, setLoading] = useState(true)
  const [loadingImage, setLoadingImage] = useState(false)
  const [textContent, setText] = useState('')
  const [attributesID, AttributesID] = useState()
  const [attributesName, AttributesName] = useState()
  const [over10240, setOver10240] = useState(false)
  const [isNULL, setIsNULL] = useState(false)
  const [isOpenConfirm, setIsOpenConfirm] = useState(false)
  const [message, setMessage] = useState()
  const [loadingPost, setLoadingPost] = useState(false)
  const [isUnread, setIsUnRead] = useState(false)

  const ClearlState = () => {
    setimageUri()
    AttributesID(null)
    setFormData()
    setText('')
    getList()
    AttributesName(t('selectAttribute'))
  }
  useEffect(() => {
    getList()
    getRead()
  }, [])
  useEffect(() => {
    setLoading(true)
    const unsubscribe = navigation.addListener('focus', () => {
      getRead()
    })
    return unsubscribe
  }, [navigation])
  const getList = () => {
    OpinionServices.getListAttribute()
      .then((res) => {
        if (res.success) {
          setAttributes(res.data)
          setLoading(false)
        } else {
          Alert.alert(res.message)
        }
      })
      .catch((error) => {
        Alert.alert(error.message)
      })
    OpinionServices.getHistory()
      .then((res) => {
        if (res.success) {
          setPost(res.data)
          setLoading(false)
        } else {
          Alert.alert(res.message)
        }
      })
      .catch((error) => {
        Alert.alert(error.message)
      })
  }

  const getRead = async () => {
    await OpinionServices.getRead().then(res => {
      if (res.success) {
        setIsUnRead(res.data?.unread)
      }
    })
  }

  const openGallery = () => {
    let options = {
      options: {
        path: 'images',
        mediaType: 'photo',
      },
      includeBase64: true,
    }
    launchImageLibrary(options, (response) => {
      if (response.didCancel) {
        console.log('Cancel')
      } else if (response.error) {
        console.log('Error')
      } else {
        const assets = response
        const uri = assets.assets[0].uri
        setimageUri(uri)
        setLoadingImage(true)
        const data = new FormData()

        data.append('image', {
          type: 'image/jpg',
          uri: assets.assets[0].uri,
          name: assets.assets[0].fileName,
        })

        OpinionServices.uploadImage(data)
          .then((response) => {
            if (response.success) {
              setFormData(response.data)
              setLoadingImage(false)
              SheetManager.hide('selectImage')
            } else {
              setOver10240(true)
            }
          })
          .catch((error) => {
            Alert.alert(error.message)
          })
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
    launchCamera(options, (response) => {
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
        const { uri } = assets[0]
        setimageUri(uri)
        setLoadingImage(true)
        const data = new FormData()
        data.append('image', {
          type: 'image/jpg',
          uri: assets[0].uri,
          name: assets[0].fileName,
        })
        if (assets[0].fileSize < 10400000) {
          OpinionServices.uploadImage(data)
            .then((response) => {
              if (response.success) {
                setFormData(response.data)
                setLoadingImage(false)
                SheetManager.hide('selectImage')
              } else {
                setOver10240(true)
              }
            })
            .catch((error) => {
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

  const create = async () => {
    if(loadingPost) {
      return
    }
    setLoadingPost(true)
    var err = ''
    if (attributesID == null) {
      err = t('attributeIsRequired')
      setIsNULL(true)
    } else if (textContent === '') {
      err = t('contentIsRequired')
      setIsNULL(true)
    }
    const submitData = {
      attribute_id: attributesID,
      comment_content: textContent,
      image: formdataImage,
    }
    if (err === '') {
      OpinionServices.createOpinion(submitData)
        .then((res) => {
          if (res.success) {
            setMessage(res.message)
            setIsOpenConfirm(true)
            ClearlState()
          } else {
            setMessage(res.message)
            setIsOpenConfirm(true)
          }
          setLoadingPost(false)
        })
        .catch((error) => {
          Alert.alert(error.message)
          setLoadingPost(false)
        })
      } else {
        setLoadingPost(false)
      }
  }
  return (
    <View style={[Layout.fill, BackgroundColors.white]}>
      <KeyboardAvoidingView
        enabled={false}
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        style={Layout.fill}
      >
        <View style={[Layout.fill, BackgroundColors.white]}>
          <Header
            isShowBack
            title={t('luckyOpinion1')}
            rightIcon
            iconName={Images.luckyOpinion}
          />

          <ScrollView
            style={Gutters.largeHMargin}
            showsVerticalScrollIndicator={false}
          >
            {loading ? (
              <View style={[Layout.fill, Layout.center]}>
                <ActivityIndicator size="large" color={Colors.grey1} />
              </View>
            ) : (
              <View style={Layout.fill}>
                <View style={Gutters.largeTPadding}>
                  <RenderUnderLine
                    text="numberOfPosts"
                    color={Colors.blue}
                    image={Images.luckyOpinion}
                    tintColor={Colors.blue}
                  />
                </View>
                <View style={[Gutters.largePadding, Layout.center]}>
                  <Text allowFontScaling={false} style={Fonts.textRegular}>
                    {posted.length} {t('case')}
                  </Text>
                </View>
                <SelectDropdown
                  allowFontScaling={false}
                  data={attributes}
                  onSelect={(selectedItem) => {
                    AttributesID(selectedItem.id)
                    AttributesName(selectedItem.attribute_name)
                  }}
                  defaultButtonText={t('selectAttribute')}
                  buttonTextAfterSelection={() => {
                    return attributesName
                  }}
                  rowTextForSelection={(item) => {
                    return item.attribute_name
                  }}
                  buttonStyle={{
                    ...BackgroundColors.white,
                    ...Layout.fullWidth,
                    ...BorderColors.greyBoder2,
                    ...Common.smallBorderRadius,
                    ...{ borderRadius: 10 },
                  }}
                  buttonTextStyle={{
                    ...Fonts.textSmall,
                    opacity: 0.6,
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
                <TextInput
                  allowFontScaling={false}
                  style={[
                    Common.textInputMulti,
                    { borderRadius: 10, minHeight: height * 0.15 },
                    Gutters.regularHPadding,
                    Fonts.textSmall,
                  ]}
                  value={textContent}
                  onChangeText={(newText) => setText(newText)}
                  placeholder="投稿内容を入力（オピニオンBOXは未来のための良いアイデアを集める機能です。緊急性の高い案件や問題は直ちに上司へ報告するようにしてください。）"
                  multiline={true}
                />
                <TouchableOpacity
                  onPress={() => {
                    SheetManager.show('selectImage')
                  }}
                  style={Gutters.regularHPadding}
                >
                  <View
                    style={[
                      Gutters.largeHMargin,
                      Layout.center,
                      Gutters.smallPadding,
                      BackgroundColors.yellow,
                      Common.smallBorderRadius,
                    ]}
                  >
                    <Text
                      allowFontScaling={false}
                      style={[Fonts.textSmall, Fonts.textWhite]}
                    >
                      {t('selectImage')}
                    </Text>
                  </View>
                </TouchableOpacity>
                {imageUri != null ? (
                  <View style={[Gutters.smallTPadding, Layout.center]}>
                    <View
                      style={[Gutters.smallVPadding, Layout.row, Layout.center]}
                    >
                      <Image
                        source={{ uri: imageUri ? imageUri : null }}
                        style={[
                          {
                            width: width * 0.2,
                            height: height * 0.12,
                          },
                          BorderColors.greyBoder2,
                        ]}
                        resizeMode="stretch"
                      />
                      <View>
                        <TouchableOpacity
                          style={[
                            { position: 'absolute', right: -12, bottom: 36 },
                          ]}
                          onPress={() => {
                            Alert.alert(t('deleteImage'), '', [
                              {
                                text: t('cancel'),
                                onPress: () => {},
                              },
                              {
                                text: t('yes'),
                                onPress: () => {
                                  setimageUri()
                                },
                              },
                            ])
                          }}
                        >
                          <View style={[]}>
                            <Text
                              allowFontScaling={false}
                              style={[
                                Fonts.textBold,
                                Fonts.textSmall,
                                Gutters.tinyHPadding,
                                Common.smallBorderRadius,
                                BackgroundColors.grey1,
                              ]}
                            >
                              X
                            </Text>
                          </View>
                        </TouchableOpacity>
                      </View>
                    </View>
                  </View>
                ) : null}
                <TouchableOpacity
                  onPress={() => {
                    create()
                  }}
                >
                  <View
                    style={[
                      Layout.center,
                      Gutters.smallTMargin,
                      Gutters.smallHMargin,
                      Gutters.smallPadding,
                      BorderColors.blueBoder2,
                      BackgroundColors.blue,
                      Common.smallBorderRadius,
                    ]}
                  >
                    <Text
                      allowFontScaling={false}
                      style={[Fonts.textSmall, Fonts.textBold, Fonts.textWhite]}
                    >
                      {t('post')}
                    </Text>
                  </View>
                </TouchableOpacity>
                <TouchableOpacity
                  onPress={() => navigation.navigate('PostHistory')}
                >
                  <View
                    style={[
                      Layout.center,
                      Gutters.smallVMargin,
                      Gutters.smallHMargin,
                      Gutters.smallPadding,
                      BorderColors.blueBoder2,
                      BackgroundColors.white,
                      Common.smallBorderRadius,
                    ]}
                  >
                    <Text
                      allowFontScaling={false}
                      style={[Fonts.textSmall, Fonts.textBold, Fonts.textBlue]}
                    >
                      {t('postHistory')}
                    </Text>
                  </View>
                    {isUnread && 
                        <View style={[Common.redDotOpinion, BackgroundColors.orange]} />
                    }
                </TouchableOpacity>
                <View style={{ height: height * 0.05 }} />
              </View>
            )}
          </ScrollView>
          {loadingPost && <LoadingView />}
          <Footer />
          <ActionSheet id="selectImage">
            <View style={[Gutters.largeVPadding, Gutters.smallHMargin]}>
              <TouchableOpacity
                onPress={() => {
                  openGallery()
                }}
              >
                <View
                  style={[
                    Gutters.smallPadding,
                    BorderColors.grey2Boder2,
                    Common.smallBorderRadius,
                  ]}
                >
                  <Text allowFontScaling={false} style={Gutters.tinyVPadding}>
                    {t('library')}
                  </Text>
                </View>
              </TouchableOpacity>
              <TouchableOpacity
                onPress={() => {
                  openCamera()
                }}
              >
                <View
                  style={[
                    Gutters.smallTMargin,
                    Gutters.smallPadding,
                    BorderColors.grey2Boder2,
                    { borderRadius: 10 },
                  ]}
                >
                  <Text allowFontScaling={false} style={Gutters.tinyVPadding}>
                    {t('camera')}
                  </Text>
                </View>
              </TouchableOpacity>
              <TouchableOpacity
                onPress={() => {
                  SheetManager.hide('selectImage')
                }}
              >
                <View
                  style={[
                    Gutters.smallTMargin,
                    Gutters.smallPadding,
                    BorderColors.grey2Boder2,
                    { borderRadius: 10 },
                  ]}
                >
                  <Text allowFontScaling={false} style={Gutters.tinyVPadding}>
                    {t('cancel')}
                  </Text>
                </View>
              </TouchableOpacity>
            </View>
          </ActionSheet>
        </View>
      </KeyboardAvoidingView>
      {loadingImage && <LoadingView />}
      <BaseModal
        isNotification
        isOpen={over10240}
        message={t('imageNoLargerThan10240')}
        onSave={() => {
          setOver10240(false)
          setLoadingImage(false)
          setimageUri()
          setFormData()
        }}
      />
      <BaseModal
        isNotification
        isOpen={isOpenConfirm}
        message={message}
        onSave={() => {
          setIsOpenConfirm(false)
        }}
      />
      <BaseModal
        isNotification
        isOpen={isNULL}
        message={
          attributesID == null
            ? t('attributeIsRequired')
            : textContent === ''
            ? t('contentIsRequired')
            : null
        }
        onSave={() => {
          setIsNULL(false)
        }}
      />
    </View>
  )
}
export default LuckyOpinionContainer
