import React, { useState, useEffect, useRef, useCallback } from 'react'
import { useDispatch } from 'react-redux'
import {
  View,
  Text,
  TextInput,
  KeyboardAvoidingView,
  TouchableOpacity,
  Platform,
  Alert,
  TouchableWithoutFeedback,
  Linking,
} from 'react-native'
import { ScrollView } from 'react-native-gesture-handler'
import FontAwesome from 'react-native-vector-icons/FontAwesome'
import DatePicker from 'react-native-date-picker'
import { RichEditor, RichToolbar, actions } from 'react-native-pell-rich-editor'
import ActionSheet, { SheetManager } from 'react-native-actions-sheet'
import { launchCamera, launchImageLibrary } from 'react-native-image-picker'
import LoadingView from '../../Components/loadingModal'
import moment from 'moment'
import { useNavigation } from '@react-navigation/native'
import GetUnRead from '@/Store/News/GetUnRead'
import { useTheme } from '@/Theme'
import { useTranslation } from 'react-i18next'
import { Header, Footer, Checkbox, BaseModal } from '@/Components'
import { NewsServices } from '../../Services/NewsServices'
import Styles from '../../Theme/container/CreateNew'
import { OpinionServices } from '../../Services/OpinionServices'
import { Config } from '../../Config/index'
import { check, PERMISSIONS, RESULTS, request } from 'react-native-permissions'
import SelectDropdown from 'react-native-select-dropdown'
import AntDesign from 'react-native-vector-icons/AntDesign'
import Icon from 'react-native-vector-icons/Feather'
import DocumentPicker from 'react-native-document-picker';

moment.locale('ja')

const CreateNewContainer = () => {
  const { t } = useTranslation()
  const navigation = useNavigation()
  const { Layout, Fonts, BackgroundColors, Common, Gutters, Colors, BorderColors } = useTheme()
  const styles = Styles(Layout, Fonts, BackgroundColors, Common, Gutters, Colors, BorderColors)

  const [newsConfig, setNewsConfig] = useState()
  const [title, setTitle] = useState('')
  const [publishedDate, setPublishedDate] = useState(new Date())
  const [deliveryAll, setDeliveryAll] = useState(false)

  const [isShowDepartList, setIsShowDepartList] = useState(false)
  const [departSelected, setDepartSelected] = useState([])

  const [isShowTeamList, setIsShowTeamList] = useState(false)
  const [teamSelected, setTeamSelected] = useState([])

  const [isShowStoreList, setIsShowStoreList] = useState(false)
  const [storesSelected, setStoresSelected] = useState([])

  const [isShowLayerList, setIsShowLayerList] = useState(false)
  const [layerSelected, setLayerSelected] = useState([])

  const [isShowPosList, setIsShowPosList] = useState(false)
  const [posSelected, setPosSelected] = useState([])

  const [isShowEmpList, setIsShowEmpList] = useState(false)
  const [empSelected, setEmpSelected] = useState([])

  const [content, setContent] = useState('')
  const [openDatePicker, setOpenDatePicker] = useState(false)

  const [messageInvalid, setMessageInvalid] = useState()
  const [isInvalid, setIsInvalid] = useState(false)
  const [messageSuccess, setMessageSuccess] = useState()
  const [isSuccess, setIsSuccess] = useState(false)
  const [isSendImmediately, setIsSendImmediately] = useState(false)
  const [loadingImage, setLoadingImage] = useState(false)
  const [over10240, setOver10240] = useState(false)
  const [richFocused, setRichFocused] = useState(false)

  const richText = useRef(null)
  const contentRef = useRef('')
  const [loadingCreateNews, setLoadingCreateNews] = useState(false)

  const[fileType, setFileType] = useState('')
  const[fileUri, setFileUri] = useState('')
  const[fileName, setFileName] = useState('')
  const[isFile, setIsFile] = useState(false)

  const selectMyFiles = async () => {
    try {
      const result = await DocumentPicker.pick({
        copyTo: 'documentDirectory',
        allowMultiSelection: false,
        type: [
          DocumentPicker.types.pdf,
        ],
      });
      
      const {name, uri, size, type, fileCopyUri} = result[0];
      if (size < 10000000) {
        setFileType(type)
        setFileUri(uri)
        setFileName(name)
        setIsFile(true)
      } else {
        setOver10240(true)
      }
 
    } catch (err) {
      if (DocumentPicker.isCancel(err)) {
      } else {
        throw err;
      }
    }
  };

  const dispatch = useDispatch()

  useEffect(() => {
    getNewsConfig()
  }, [])

  const getNewsConfig = () => {
    NewsServices.getNewsConfig()
      .then(res => {
        if (res.success) {
          setNewsConfig(res.data)
        } else {
          Alert.alert(res.message)
        }
      })
      .catch(error => {
        Alert.alert(error.message)
      })
  }

  const handleChange = useCallback(html => {
    contentRef.current = html
  }, [])

  const onPressAddImage = useCallback(() => {
    SheetManager.show('selectImage')
  }, [])

  // const checkPermission = async () => {
  //   const result = await checkMultiple([
  //     PERMISSIONS.ANDROID.CAMERA,
  //     PERMISSIONS.IOS.CAMERA,
  //     PERMISSIONS.ANDROID.READ_MEDIA_IMAGES,
  //     PERMISSIONS.IOS.MEDIA_LIBRARY,
  //   ])
  //   if (Platform.OS === 'android') result['android.permission.CAMERA'] === 'granted'
  // }

  const openGallery = () => {
    if (Platform.OS === 'ios') {
      richText.current?.insertHTML('<div></div>')
    }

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
        console.log('Error')
      } else {
        const assets = response

        if ((assets.assets ?? []).length === 0) {
          return
        }

        setLoadingImage(true)

        const data = new FormData()

        data.append('image', {
          type: 'image/jpg',
          uri: assets.assets[0].uri,
          name: assets.assets[0].fileName,
        })

        if (assets.assets[0].fileSize < 10000000) {
          OpinionServices.uploadImage(data)
            .then(response => {
              console.log(`${Config.IMAGE_URL}${response.data}`, 'after uploading image')
              if (response.success) {
                richText.current?.insertImage(`${Config.IMAGE_URL}${response.data}`)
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
      richText.current?.insertHTML('<div></div>')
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
        if (assets.length === 0) {
          return
        }
        if (assets[0].fileSize < 10400000) {
          OpinionServices.uploadImage(data)
            .then(response => {
              if (response.success) {
                setLoadingImage(false)
                console.log('IMAGE PATH:', `${Config.IMAGE_URL}${response.data}`)
                richText.current?.insertImage(`${Config.IMAGE_URL}${response.data}`)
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

  const handleSelectDepart = item => {
    const departData = item
    setDepartSelected(prev => {
      const departIndex = prev.findIndex(depart => depart.id === departData.id)
      if (departIndex >= 0) {
        const newSelectedDeparts = [...prev]
        newSelectedDeparts.splice(departIndex, 1)
        return newSelectedDeparts
      } else {
        return [...prev, departData]
      }
    })
  }

  const handleRemoveDepart = item => {
    setDepartSelected(prev => {
      const departIndex = departSelected.findIndex(depart => depart.id === item.id)
      const newSelectedDeparts = [...prev]
      newSelectedDeparts.splice(departIndex, 1)
      return newSelectedDeparts
    })
  }

  const handleSelectTeam = item => {
    const teamData = item
    setTeamSelected(prev => {
      const teamIndex = prev.findIndex(team => team.id === teamData.id)
      if (teamIndex >= 0) {
        const newSelectedTeams = [...prev]
        newSelectedTeams.splice(teamIndex, 1)
        return newSelectedTeams
      } else {
        return [...prev, teamData]
      }
    })
  }

  const handleRemoveTeam = item => {
    setTeamSelected(prev => {
      const teamIndex = teamSelected.findIndex(team => team.id === item.id)
      const newSelectedTeams = [...prev]
      newSelectedTeams.splice(teamIndex, 1)
      return newSelectedTeams
    })
  }

  const handleSelectStore = item => {
    const storeData = item
    setStoresSelected(prev => {
      const storeIndex = prev.findIndex(store => store.id === storeData.id)
      if (storeIndex >= 0) {
        const newSelectedStores = [...prev]
        newSelectedStores.splice(storeIndex, 1)
        return newSelectedStores
      } else {
        return [...prev, storeData]
      }
    })
  }

  const handleRemoveStore = item => {
    setStoresSelected(prev => {
      const storeIndex = storesSelected.findIndex(store => store.id === item.id)
      const newSelectedStores = [...prev]
      newSelectedStores.splice(storeIndex, 1)
      return newSelectedStores
    })
  }

  const handleSelectLayer = item => {
    const layerData = item
    setLayerSelected(prev => {
      const layerIndex = prev.findIndex(layer => layer.id === layerData.id)
      if (layerIndex >= 0) {
        const newSelectedLayers = [...prev]
        newSelectedLayers.splice(layerIndex, 1)
        return newSelectedLayers
      } else {
        return [...prev, layerData]
      }
    })
  }

  const handleRemoveLayer = item => {
    setLayerSelected(prev => {
      const layerIndex = layerSelected.findIndex(layer => layer.id === item.id)
      const newSelectedLayers = [...prev]
      newSelectedLayers.splice(layerIndex, 1)
      return newSelectedLayers
    })
  }

  const handleSelectPos = item => {
    const postData = item
    setPosSelected(prev => {
      const layerIndex = prev.findIndex(pos => pos.id === postData.id)
      if (layerIndex >= 0) {
        const newSelectedPos = [...prev]
        newSelectedPos.splice(layerIndex, 1)
        return newSelectedPos
      } else {
        return [...prev, postData]
      }
    })
  }

  const handleRemovePos = item => {
    setPosSelected(prev => {
      const posIndex = posSelected.findIndex(pos => pos.id === item.id)
      const newSelectedLayers = [...prev]
      newSelectedLayers.splice(posIndex, 1)
      return newSelectedLayers
    })
  }

  const handleSelectEmp = item => {
    const empData = item
    setEmpSelected(prev => {
      const empIndex = prev.findIndex(emp => emp.id === empData.id)
      if (empIndex >= 0) {
        const newSelectedEmp = [...prev]
        newSelectedEmp.splice(empIndex, 1)
        return newSelectedEmp
      } else {
        return [...prev, empData]
      }
    })
  }

  const handleRemoveEmp = item => {
    setEmpSelected(prev => {
      const empIndex = empSelected.findIndex(emp => emp.id === item.id)
      const newSelectedEmps = [...prev]
      newSelectedEmps.splice(empIndex, 1)
      return newSelectedEmps
    })
  }

  const submitCreateNews = () => {
    if(loadingCreateNews) {
      return
    }
    setLoadingCreateNews(true)

    var err = ''
    if (title === '') {
      err = t('plsInputTitle')
      setMessageInvalid(err)
      setIsInvalid(true)
    } else if (contentRef?.current === '') {
      err = t('plsInputContent')
      setMessageInvalid(err)
      setIsInvalid(true)
    }

    // const contentConvert = content.split(/\r?\n|\r/g)
    // let contentString = ''
    // for (let i = 0; i < contentConvert.length; i++) {
    //   contentString += `<div>${contentConvert[i]}</div> `
    // }
    const contentString = contentRef?.current

    if (err === '') {
      const submitData = new FormData()
      if(isFile) {
        submitData.append('news_file', {
            type: fileType,
            uri: fileUri,
            name: fileName,
        })
      }
      submitData.append('title', title)
      submitData.append('delivery_date', moment(publishedDate).format('YYYY/MM/DD HH:mm'))
      submitData.append('delivery_all', deliveryAll ? 1 : 0)
      for (var i = 0; i < departSelected.map(item => item.id).length; i++) {
        submitData.append('department_id[]', departSelected.map(item => item.id)[i]);
      }
      for (var i = 0; i < teamSelected.map(item => item.id).length; i++) {
        submitData.append('team_id[]', teamSelected.map(item => item.id)[i]);
      }
      for (var i = 0; i < storesSelected.map(item => item.id).length; i++) {
        submitData.append('store_id[]', storesSelected.map(item => item.id)[i]);
      }
      for (var i = 0; i < layerSelected.map(item => item.id).length; i++) {
        submitData.append('layer_id[]', layerSelected.map(item => item.id)[i]);
      }
      for (var i = 0; i < posSelected.map(item => item.id).length; i++) {
        submitData.append('position_id[]', posSelected.map(item => item.id)[i]);
      }
      for (var i = 0; i < empSelected.map(item => item.id).length; i++) {
        submitData.append('employment_id[]', empSelected.map(item => item.id)[i]);
      }
      submitData.append('content', contentString)
      submitData.append('file_name', fileName)

      // const submitData = {
      //   title: title,
      //   delivery_date: moment(publishedDate).format('YYYY/MM/DD HH:mm'),
      //   delivery_all: deliveryAll ? 1 : 0,
      //   department_id: departSelected.map(item => item.id),
      //   team_id: teamSelected.map(item => item.id),
      //   store_id: storesSelected.map(item => item.id),
      //   layer_id: layerSelected.map(item => item.id),
      //   position_id: posSelected.map(item => item.id),
      //   employment_id: empSelected.map(item => item.id),
      //   content: contentString,
      // }

    //   console.log(submitData)
      // setLoadingCreateNews(false)

      NewsServices.submitCreateNews(submitData)
        .then(res => {
          if (res.success) {
            setMessageSuccess(res.message)
            setIsSuccess(true)
          } else {
            console.log(res)
            setMessageInvalid(res.message)
            setIsInvalid(true)
          }          
          setLoadingCreateNews(false)
        })
        .catch(error => {
          setMessageInvalid(error.message)
          setIsInvalid(true)          
          setLoadingCreateNews(false)
        })
    } else {
      setLoadingCreateNews(false)
    }
  }

  const handleRemoveFile = () => {
    setFileType('')
    setFileUri('')
    setFileName('')
    setIsFile(false)
  }

  try {
    return (
      <View style={[Layout.fill, BackgroundColors.white]}>
        <KeyboardAvoidingView
          behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
          style={Layout.fill}
          keyboardVerticalOffset={-10}>
          <Header isShowBack title={t('newnews')} rightIcon />
          <ScrollView
            style={[Layout.fill, BackgroundColors.white]}
            onTouchStart={e => {
              if (richText.current?.isKeyboardOpen && richFocused) {
                console.log(richText.current?.isKeyboardOpen)
                richText.current.dismissKeyboard()
              }
            }}>
            <View style={[Common.container, Gutters.largeVMargin]}>
              <View>
                <Text allowFontScaling={false} style={Fonts.textSmall}>
                  {t('newsTitle')}
                </Text>
                <TextInput
                  allowFontScaling={false}
                  style={Common.textInput}
                  multiline={true}
                  value={title}
                  onChangeText={setTitle}
                />
              </View>

              <View style={[Gutters.smallVMargin, Layout.row]}>
                <Checkbox
                  checked={isSendImmediately}
                  borderColor={Colors.grey1}
                  checkedColor={Colors.blue}
                  checkHandle={() => {
                    setIsSendImmediately(!isSendImmediately)
                    if (!isSendImmediately) {
                      setPublishedDate(new Date())
                    }
                  }}
                />
                <TouchableOpacity
                  onPress={() => {
                    setIsSendImmediately(!isSendImmediately)
                    if (!isSendImmediately) {
                      setPublishedDate(new Date())
                    }
                  }}>
                  <Text allowFontScaling={false} style={[Fonts.textSmall, Gutters.smallLMargin]}>
                    {t('sendImmediately')}
                  </Text>
                </TouchableOpacity>
              </View>

              <View>
                <Text allowFontScaling={false} style={Fonts.textSmall}>
                  {t('publishedDate')}
                </Text>
                {isSendImmediately ? (
                  <View style={styles.selectStoreInputDisable} />
                ) : (
                  <TouchableOpacity style={styles.titleInput} onPress={() => setOpenDatePicker(true)}>
                    <Text allowFontScaling={false} style={Fonts.textSmall}>
                      {moment(publishedDate).format('lll')}
                    </Text>
                    <FontAwesome name="calendar" size={24} color={Colors.blue} />
                  </TouchableOpacity>
                )}
                <DatePicker
                  title={t('selectPublishedDate')}
                  cancelText={t('cancel')}
                  confirmText={t('confirm')}
                  modal
                  open={openDatePicker}
                  date={publishedDate}
                  textColor={Colors.grey2}
                  locale="ja-JP"
                  androidVariant="iosClone"
                  onConfirm={date => {
                    setOpenDatePicker(false)
                    setPublishedDate(date)
                  }}
                  onCancel={() => {
                    setOpenDatePicker(false)
                  }}
                  mode="datetime"
                  style={{
                    backgroundColor: 'red',
                  }}
                />
              </View>

              <View style={[Gutters.smallVMargin, Layout.row]}>
                <Checkbox
                  checked={deliveryAll}
                  borderColor={Colors.grey1}
                  checkedColor={Colors.blue}
                  checkHandle={() => {
                    setDeliveryAll(!deliveryAll)
                  }}
                />
                <TouchableOpacity
                  onPress={() => {
                    setDeliveryAll(!deliveryAll)
                  }}>
                  <Text allowFontScaling={false} style={[Fonts.textSmall, Gutters.smallLMargin]}>
                    {t('checkAll')}
                  </Text>
                </TouchableOpacity>
              </View>

              <View>
                <Text allowFontScaling={false} style={Fonts.textSmall}>
                  {t('department')}
                </Text>

                <TouchableWithoutFeedback onPress={() => setIsShowDepartList(!isShowDepartList)}>
                  <View style={styles.selectStoreInput}>
                    <ScrollView horizontal showsHorizontalScrollIndicator={false}>
                      {departSelected.map(item => (
                        <View key={item.id} style={styles.storeItem} onStartShouldSetResponder={() => true}>
                          <Text allowFontScaling={false} style={Fonts.textSmall}>
                            {item.department_name}
                          </Text>
                          <TouchableOpacity style={styles.removeStoreItem} onPress={() => handleRemoveDepart(item)}>
                            <AntDesign name="closecircle" size={16} color={Colors.blue} />
                          </TouchableOpacity>
                        </View>
                      ))}
                    </ScrollView>
                    <FontAwesome name={isShowDepartList ? 'caret-up' : 'caret-down'} size={24} color={Colors.blue} />
                  </View>
                </TouchableWithoutFeedback>

                {isShowDepartList && (
                  <ScrollView showsVerticalScrollIndicator={false} style={styles.storeOptionWrapper}>
                    {(newsConfig?.departments || []).map(item => (
                      <View key={item.id} style={styles.storeOptionItem}>
                        <View style={{ flex: 1 }}>
                          <Text allowFontScaling={false} style={Fonts.textSmall}>
                            {item.department_name}
                          </Text>
                        </View>
                        <TouchableOpacity onPress={() => handleSelectDepart(item)}>
                          <AntDesign
                            name={departSelected.some(team => team.id === item.id) ? 'minuscircle' : 'pluscircleo'}
                            size={24}
                            color={Colors.blue}
                          />
                        </TouchableOpacity>
                      </View>
                    ))}
                  </ScrollView>
                )}
              </View>

              <View>
                <Text allowFontScaling={false} style={Fonts.textSmall}>
                  {t('team')}
                </Text>
                <TouchableWithoutFeedback onPress={() => setIsShowTeamList(!isShowTeamList)}>
                  <View style={styles.selectStoreInput}>
                    <ScrollView horizontal showsHorizontalScrollIndicator={false}>
                      {teamSelected.map(item => (
                        <View key={item.id} style={styles.storeItem} onStartShouldSetResponder={() => true}>
                          <Text allowFontScaling={false} style={Fonts.textSmall}>
                            {item.name}
                          </Text>
                          <TouchableOpacity style={styles.removeStoreItem} onPress={() => handleRemoveTeam(item)}>
                            <AntDesign name="closecircle" size={16} color={Colors.blue} />
                          </TouchableOpacity>
                        </View>
                      ))}
                    </ScrollView>
                    <FontAwesome name={isShowTeamList ? 'caret-up' : 'caret-down'} size={24} color={Colors.blue} />
                  </View>
                </TouchableWithoutFeedback>

                {isShowTeamList && (
                  <ScrollView showsVerticalScrollIndicator={false} style={styles.storeOptionWrapper}>
                    {(newsConfig?.teams || []).map(item => (
                      <View key={item.id} style={styles.storeOptionItem}>
                        <View style={{ flex: 1 }}>
                          <Text allowFontScaling={false} style={Fonts.textSmall}>
                            {item.name}
                          </Text>
                        </View>
                        <TouchableOpacity onPress={() => handleSelectTeam(item)}>
                          <AntDesign
                            name={teamSelected.some(store => store.id === item.id) ? 'minuscircle' : 'pluscircleo'}
                            size={24}
                            color={Colors.blue}
                          />
                        </TouchableOpacity>
                      </View>
                    ))}
                  </ScrollView>
                )}
              </View>

              <View>
                <Text allowFontScaling={false} style={Fonts.textSmall}>
                  {t('store')}
                </Text>

                <TouchableWithoutFeedback onPress={() => setIsShowStoreList(!isShowStoreList)}>
                  <View style={styles.selectStoreInput}>
                    <ScrollView horizontal showsHorizontalScrollIndicator={false}>
                      {storesSelected.map(item => (
                        <View key={item.id} style={styles.storeItem} onStartShouldSetResponder={() => true}>
                          <Text allowFontScaling={false} style={Fonts.textSmall}>
                            {item.store_name}
                          </Text>
                          <TouchableOpacity style={styles.removeStoreItem} onPress={() => handleRemoveStore(item)}>
                            <AntDesign name="closecircle" size={16} color={Colors.blue} />
                          </TouchableOpacity>
                        </View>
                      ))}
                    </ScrollView>
                    <FontAwesome name={isShowStoreList ? 'caret-up' : 'caret-down'} size={24} color={Colors.blue} />
                  </View>
                </TouchableWithoutFeedback>

                {isShowStoreList && (
                  <ScrollView showsVerticalScrollIndicator={false} style={styles.storeOptionWrapper}>
                    {(newsConfig?.stores || []).map(item => (
                      <View key={item.id} style={styles.storeOptionItem}>
                        <View style={{ flex: 1 }}>
                          <Text allowFontScaling={false} style={Fonts.textSmall}>
                            {item.store_name}
                          </Text>
                        </View>
                        <TouchableOpacity onPress={() => handleSelectStore(item)}>
                          <AntDesign
                            name={storesSelected.some(store => store.id === item.id) ? 'minuscircle' : 'pluscircleo'}
                            size={24}
                            color={Colors.blue}
                          />
                        </TouchableOpacity>
                      </View>
                    ))}
                  </ScrollView>
                )}
              </View>

              <View>
                <Text allowFontScaling={false} style={Fonts.textSmall}>
                  {t('layer')}
                </Text>
                <TouchableWithoutFeedback onPress={() => setIsShowLayerList(!isShowLayerList)}>
                  <View style={styles.selectStoreInput}>
                    <ScrollView horizontal showsHorizontalScrollIndicator={false}>
                      {layerSelected.map(item => (
                        <View key={item.id} style={styles.storeItem} onStartShouldSetResponder={() => true}>
                          <Text allowFontScaling={false} style={Fonts.textSmall}>
                            等級: {item.grade} {item.layer}
                          </Text>
                          <TouchableOpacity style={styles.removeStoreItem} onPress={() => handleRemoveLayer(item)}>
                            <AntDesign name="closecircle" size={16} color={Colors.blue} />
                          </TouchableOpacity>
                        </View>
                      ))}
                    </ScrollView>
                    <FontAwesome name={isShowLayerList ? 'caret-up' : 'caret-down'} size={24} color={Colors.blue} />
                  </View>
                </TouchableWithoutFeedback>
                {isShowLayerList && (
                  <ScrollView showsVerticalScrollIndicator={false} style={styles.storeOptionWrapper}>
                    {(newsConfig?.layers || []).map(item => (
                      <View key={item.id} style={styles.storeOptionItem}>
                        <View style={{ flex: 1 }}>
                          <Text allowFontScaling={false} style={Fonts.textSmall}>
                            等級: {item.grade} {item.layer}
                          </Text>
                        </View>
                        <TouchableOpacity onPress={() => handleSelectLayer(item)}>
                          <AntDesign
                            name={layerSelected.some(layer => layer.id === item.id) ? 'minuscircle' : 'pluscircleo'}
                            size={24}
                            color={Colors.blue}
                          />
                        </TouchableOpacity>
                      </View>
                    ))}
                  </ScrollView>
                )}
              </View>

              <View>
                <Text allowFontScaling={false} style={Fonts.textSmall}>
                  {t('position')}
                </Text>
                <TouchableWithoutFeedback onPress={() => setIsShowPosList(!isShowPosList)}>
                  <View style={styles.selectStoreInput}>
                    <ScrollView horizontal showsHorizontalScrollIndicator={false}>
                      {posSelected.map(item => (
                        <View key={item.id} style={styles.storeItem} onStartShouldSetResponder={() => true}>
                          <Text allowFontScaling={false} style={Fonts.textSmall}>
                            {item.attribute}
                          </Text>
                          <TouchableOpacity style={styles.removeStoreItem} onPress={() => handleRemovePos(item)}>
                            <AntDesign name="closecircle" size={16} color={Colors.blue} />
                          </TouchableOpacity>
                        </View>
                      ))}
                    </ScrollView>
                    <FontAwesome name={isShowPosList ? 'caret-up' : 'caret-down'} size={24} color={Colors.blue} />
                  </View>
                </TouchableWithoutFeedback>
                {isShowPosList && (
                  <ScrollView showsVerticalScrollIndicator={false} style={styles.storeOptionWrapper}>
                    {(newsConfig?.official_positions || []).map(item => (
                      <View key={item.id} style={styles.storeOptionItem}>
                        <View style={{ flex: 1 }}>
                          <Text allowFontScaling={false} style={Fonts.textSmall}>
                            {item.attribute}
                          </Text>
                        </View>
                        <TouchableOpacity onPress={() => handleSelectPos(item)}>
                          <AntDesign
                            name={posSelected.some(pos => pos.id === item.id) ? 'minuscircle' : 'pluscircleo'}
                            size={24}
                            color={Colors.blue}
                          />
                        </TouchableOpacity>
                      </View>
                    ))}
                  </ScrollView>
                )}
              </View>

              <View>
                <Text allowFontScaling={false} style={Fonts.textSmall}>
                  {t('employment')}
                </Text>
                <TouchableWithoutFeedback onPress={() => setIsShowEmpList(!isShowEmpList)}>
                  <View style={styles.selectStoreInput}>
                    <ScrollView horizontal showsHorizontalScrollIndicator={false}>
                      {empSelected.map(item => (
                        <View key={item.id} style={styles.storeItem} onStartShouldSetResponder={() => true}>
                          <Text allowFontScaling={false} style={Fonts.textSmall}>
                            {item.attribute}
                          </Text>
                          <TouchableOpacity style={styles.removeStoreItem} onPress={() => handleRemoveEmp(item)}>
                            <AntDesign name="closecircle" size={16} color={Colors.blue} />
                          </TouchableOpacity>
                        </View>
                      ))}
                    </ScrollView>
                    <FontAwesome name={isShowEmpList ? 'caret-up' : 'caret-down'} size={24} color={Colors.blue} />
                  </View>
                </TouchableWithoutFeedback>
                {isShowEmpList && (
                  <ScrollView showsVerticalScrollIndicator={false} style={styles.storeOptionWrapper}>
                    {(newsConfig?.employments || []).map(item => (
                      <View key={item.id} style={styles.storeOptionItem} onStartShouldSetResponder={() => true}>
                        <View style={{ flex: 1, marginRight: 8 }}>
                          <Text allowFontScaling={false} style={Fonts.textSmall}>
                            {item.attribute}
                          </Text>
                        </View>
                        <TouchableOpacity onPress={() => handleSelectEmp(item)}>
                          <AntDesign
                            name={empSelected.some(emp => emp.id === item.id) ? 'minuscircle' : 'pluscircleo'}
                            size={24}
                            color={Colors.blue}
                          />
                        </TouchableOpacity>
                      </View>
                    ))}
                  </ScrollView>
                )}
              </View>

              <View>
                <Text allowFontScaling={false} style={{ ...Fonts.textSmall, marginBottom: 10 }}>
                  {t('content')}
                </Text>

                <View style={styles.contentToolBar}>
                  <RichToolbar
                    editor={richText}
                    selectedIconTint={'#2095F2'}
                    disabledIconTint={'#bfbfbf'}
                    onPressAddImage={onPressAddImage}
                    actions={[
                      actions.setBold,
                      actions.setItalic,
                      actions.insertBulletsList,
                      actions.insertOrderedList,
                      actions.insertImage,
                    ]}
                  />
                </View>
                <RichEditor
                  androidHardwareAccelerationDisabled
                  androidLayerType={'software'}
                  placeholder={''}
                  initialFocus={false}
                  firstFocusEnd={false}
                  ref={richText}
                  style={styles.contentInputWrapper}
                  useContainer={true}
                  initialHeight={400}
                  enterKeyHint={'done'}
                  onChange={handleChange}
                  pasteAsPlainText={true}
                  allowFileAccess={true}
                  onFocus={() => setRichFocused(true)}
                  onBlur={() => setRichFocused(false)}
                />
              </View>

              <View>
                <Text allowFontScaling={false} style={{ ...Fonts.textSmall, marginTop: 10 }}>
                  {t('pdfAttach')}
                </Text>
                <View style={{...Gutters.smallVPadding, ...Layout.row, alignItems: 'center'}}>
                  <TouchableOpacity onPress={selectMyFiles}>
                    <Icon name="paperclip" size={20} style={[{color:Colors.grey1}, {marginTop: 5}]} />
                  </TouchableOpacity>
                  {isFile ? (
                    <View style={styles.fileItem} onStartShouldSetResponder={() => true}>
                    <Text allowFontScaling={false} style={Fonts.textSmall}>
                      { fileName }
                    </Text>
                    <TouchableOpacity style={styles.removeStoreItem} onPress={() => handleRemoveFile()}>
                      <AntDesign name="closecircle" size={16} color={Colors.blue} />
                    </TouchableOpacity>
                  </View>
                  ) : null}
                </View>
              </View>

              <View style={{ marginTop: 10 }}>
                <TouchableOpacity style={styles.saveBtn} onPress={submitCreateNews}>
                  <Text allowFontScaling={false} style={[Fonts.textSmall, Fonts.textWhite]}>
                    {t('send')}
                  </Text>
                </TouchableOpacity>
                <TouchableOpacity style={styles.cancelBtn} onPress={() => navigation.goBack()}>
                  <Text allowFontScaling={false} style={Fonts.textSmall}>
                    {t('cancel')}
                  </Text>
                </TouchableOpacity>
              </View>
            </View>
          </ScrollView>
        </KeyboardAvoidingView>
        <Footer />
        {loadingCreateNews && <LoadingView />}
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
          isOpen={isSuccess}
          message={messageSuccess}
          onSave={() => {
            setTitle('')
            setPublishedDate(new Date())
            setDeliveryAll(false)
            setStoresSelected([])
            setContent('')
            dispatch(GetUnRead.action())
            navigation.goBack()
            setIsSuccess(false)
          }}
        />
        <ActionSheet overlayColor={Colors.transparent} id="selectImage">
          <View style={[Gutters.largeVPadding, Gutters.smallHMargin]}>
            <TouchableOpacity
              onPress={async () => {
                const res = await check(
                  Platform.OS === 'ios' ? PERMISSIONS.IOS.MEDIA_LIBRARY : PERMISSIONS.ANDROID.READ_MEDIA_IMAGES
                )
                if (res === 'granted') {
                  openGallery()
                } else {
                  await request(
                    Platform.OS === 'ios' ? PERMISSIONS.IOS.MEDIA_LIBRARY : PERMISSIONS.ANDROID.READ_MEDIA_IMAGES
                  )
                  openGallery()
                }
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
      </View>
    )
  } catch (error) {
    console.log('error', error)
    return <View />
  }
}

export default CreateNewContainer
