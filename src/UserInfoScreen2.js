import React, { useState, useEffect } from 'react'
import { connect } from 'react-redux'
import { bindActionCreators } from 'redux'
import PropTypes, { string } from 'prop-types'
import Toast, { DURATION } from 'react-native-easy-toast'
import {
  Image,
  TouchableOpacity,
  ScrollView,
  Platform,
  ActivityIndicator,
  Dimensions,
  TextInput,
} from 'react-native'
import RNRestart from 'react-native-restart'
import DateTimePickerModal from 'react-native-modal-datetime-picker'
import {
  PERMISSIONS,
  requestMultiple,
  checkMultiple,
} from 'react-native-permissions'
// import ImagePicker from 'react-native-image-picker';
import ImagePicker from 'react-native-image-crop-picker'
import Icon from 'react-native-vector-icons/FontAwesome'
import moment from 'moment'
import {
  Button,
  Block,
  Text,
  BaseModal,
  Card,
  FarmHeader,
  Loading,
  CheckBox,
  TextCurrency,
  Input,
  Radio,
} from '../../Components'
import UserActions from '../../Stores/User/Actions'
import CartActions from '../../Stores/Cart/Actions'
import { userService } from '../../Services/UserService'
import { strings } from '../../Locate/I18n'
import Style from './UserInfoScreenStyle'
import { Images, Colors } from '../../Theme'
import { resetUser, getCart } from '../../Utils/storage.helper'
import { Config } from '../../Config/index'
import { Screens } from '../../Utils/screens'
import { Constants } from '../../Utils/constants'
import { LoginManager } from 'react-native-fbsdk'
import { checkPermission, requestPermission } from '../../Utils/commonFunction'
import { getLanguages } from 'react-native-i18n'
const { height, width } = Dimensions.get('window')

function UserInfoScreen({ navigation }) {
  const [profile, setProfile] = useState({})
  const [openDateTime, setOpenDateTime] = useState(false)
  const [openPopupCamera, setOpenPopupCamera] = useState(false)
  const [err, setErr] = useState('')
  const [loadingSave, setLoadingSave] = useState(false)

  useEffect(() => {
    setProfile(navigation.state.params)
    requestPermission()
  }, [])

  const BlockInfoBirthday = ({ label, value }) => {
    return (
      <Block flex={false} margin={[5, 0]}>
        <Text allowFontScaling={false} bold color={Colors.black} size={15}>
          {label}
        </Text>
        <Block
          flex={false}
          row
          style={{ borderBottomWidth: 1 }}
          space="between"
          center
        >
          <Text
            allowFontScaling={false}
            bold
            color={Colors.black}
            size={15}
            style={{ paddingVertical: 5 }}
          >
            {value}
          </Text>
          <TouchableOpacity onPress={() => setOpenDateTime(true)}>
            <Icon name="calendar" size={20} style={{ marginRight: 10 }} />
          </TouchableOpacity>
        </Block>
      </Block>
    )
  }

  const openCamera = () => {
    ImagePicker.openCamera({
      forceJpg: true,
      mediaType: 'photo',
    }).then((image) => {
      setOpenPopupCamera(false)
      if (image.path && image.mime) {
        const name = image.path.replace(/^.*[\\\/]/, '')
        let data = new FormData()
        data.append('files', {
          uri: image.path,
          name: name,
          type: image.mime,
        })
        userService
          .uploadImage(data, 0)
          .then((response) => {
            console.log(response.data.length)
            if (response.success) {
              const { data } = response
              profile.avatar = data[0].uploadId
              setProfile({ ...profile })
            } else {
              console.log(res)
            }
          })
          .catch((error) => {})
      }
    })
  }

  const openPicker = () => {
    ImagePicker.openPicker({
      forceJpg: true,
      mediaType: 'photo',
    }).then((image) => {
      setOpenPopupCamera(false)
      if (image.path && image.mime) {
        const name = image.path.replace(/^.*[\\\/]/, '')
        let data = new FormData()
        data.append('files', {
          uri: image.path,
          name: name,
          type: image.mime,
        })
        userService
          .uploadImage(data, 0)
          .then((response) => {
            if (response.success) {
              const { data } = response
              profile.avatar = data[0].uploadId
              setProfile({ ...profile })
            } else {
            }
          })
          .catch((error) => {})
      }
    })
  }

  const PopupCamera = () => {
    return (
      <BaseModal
        title={strings('UserInfo.chooseAvatar')}
        isOpen={openPopupCamera}
        bodyModal={() => (
          <Block row style={{ justifyContent: 'center' }}>
            <TouchableOpacity
              style={{ marginVertical: 10 }}
              onPress={() => openCamera()}
            >
              <Icon name="camera" size={40} color={Colors.green} />
            </TouchableOpacity>
            <TouchableOpacity
              style={{ marginVertical: 10, marginLeft: 10 }}
              onPress={() => openPicker()}
            >
              <Icon name="folder-open" size={42} color={Colors.green} />
            </TouchableOpacity>
          </Block>
        )}
        footerModal={() => <></>}
        onCancel={() => setOpenPopupCamera(false)}
        useScrollView={true}
      />
    )
  }

  const onPressSave = async () => {
    let error = ''
    const language = await getLanguages(Constants.LANGUAGE)
    if (profile.fullName === '' || profile.fullName === null) {
      error = strings('UserInfo.msgErrorRequiredName')
    } else if (profile.email === '' || profile.email === null) {
      // error = strings("UserInfo.msgErrorRequiredName");
    } else if (profile.phone === '' || profile.phone === null) {
      error = strings('UserInfo.msgErrorRequiredPhone')
    } else if (profile.birthDate === '' || profile.birthDate === null) {
      // error = strings("UserInfo.msgErrorRequiredName");
    } else if (profile.address === '' || profile.address === null) {
      // error = strings("UserInfo.msgErrorRequiredPhone");
    }
    if (error == '') {
      setLoadingSave(true)
      userService
        .updateProfile(profile, language)
        .then((response) => {
          if (response.success) {
            navigation.navigate(Screens.ACCOUNT)
          } else {
            error = strings('UserInfo.msgUpdateProfileFailed')
          }
          setLoadingSave(false)
        })
        .catch((err) => (error = err))
    }
    setErr(error)
  }

  return (
    <Block style={Style.view}>
      <FarmHeader
        title={strings('Profile.headerTitle')}
        isShowBack
        navigation={navigation}
      />
      <Block>
        <ScrollView>
          <Block middle padding={[20, 20, 0, 20]} flex={false}>
            <Block
              flex={false}
              style={{
                borderWidth: 4,
                width: width * 0.3 + 10,
                height: width * 0.3 + 10,
                borderRadius: width * 0.6,
                borderColor: Colors.green,
              }}
              center
              middle
            >
              <Image
                source={
                  profile
                    ? {
                        uri: `${Config.FARM_IMAGE_URL}?uploadId=${
                          profile.avatar ? profile.avatar : ''
                        }&seq=1`,
                      }
                    : Images.avatar
                }
                style={{
                  width: width * 0.3,
                  height: width * 0.3,
                  borderRadius: width * 0.6,
                }}
              />
            </Block>
            <TouchableOpacity
              activeOpacity={0.8}
              onPress={async () => {
                const permissions = await checkPermission()
                if (permissions) setOpenPopupCamera(true)
              }}
              style={{
                width: 40,
                height: 40,
                borderRadius: 20,
                position: 'absolute',
                bottom: 30,
                left: width * 0.3 - 15,
                backgroundColor: Colors.green,
                justifyContent: 'center',
                alignItems: 'center',
              }}
            >
              <Icon name="camera" size={15} color={Colors.white} />
            </TouchableOpacity>
            <Text
              allowFontScaling={false}
              style={{ marginTop: 10 }}
              bold
              size={15}
              color={Colors.red}
            >
              {err}
            </Text>
          </Block>
          <Block flex={false}>
            <Block
              flex={false}
              margin={10}
              style={Style.shadow}
              color={Colors.green5}
              padding={10}
            >
              <Block flex={false} margin={[5, 0]}>
                <Text
                  allowFontScaling={false}
                  bold
                  color={Colors.black}
                  size={15}
                >
                  {strings('UserInfo.fullName')}{' '}
                  <Text bold color={Colors.red} size={15}>
                    *
                  </Text>
                </Text>
                <TextInput
                  allowFontScaling={false}
                  style={{
                    fontSize: 15,
                    fontWeight: 'bold',
                    padding: 0,
                    borderBottomWidth: 1,
                  }}
                  value={profile ? profile.fullName : ''}
                  onChangeText={(text) =>
                    setProfile({ ...profile, fullName: text })
                  }
                />
              </Block>
              <Block flex={false} margin={[5, 0]}>
                <Text
                  allowFontScaling={false}
                  bold
                  color={Colors.black}
                  size={15}
                >
                  {strings('UserInfo.email')}
                </Text>
                <TextInput
                  allowFontScaling={false}
                  style={{
                    fontSize: 15,
                    fontWeight: 'bold',
                    padding: 0,
                    borderBottomWidth: 1,
                  }}
                  value={profile ? profile.email : ''}
                  onChangeText={(text) =>
                    setProfile({ ...profile, email: text })
                  }
                />
              </Block>
              <Block flex={false} margin={[5, 0]}>
                <Text
                  allowFontScaling={false}
                  bold
                  color={Colors.black}
                  size={15}
                >
                  {strings('UserInfo.phone')}{' '}
                  <Text bold color={Colors.red} size={15}>
                    *
                  </Text>
                </Text>
                <TextInput
                  style={{
                    fontSize: 15,
                    fontWeight: 'bold',
                    padding: 0,
                    borderBottomWidth: 1,
                  }}
                  value={profile ? profile.phone : ''}
                  keyboardType="numeric"
                  onChangeText={(text) =>
                    setProfile({ ...profile, phone: text })
                  }
                />
              </Block>
              <BlockInfoBirthday
                label={strings('UserInfo.birthDate')}
                value={
                  profile && profile.birthDay != ''
                    ? moment(profile.birthDay).format('DD/MM/YYYY')
                    : ''
                }
                onChangeText={(text) =>
                  setProfile({ ...profile, address: text })
                }
              />
              <Block flex={false} margin={[5, 0]}>
                <Text
                  allowFontScaling={false}
                  bold
                  color={Colors.black}
                  size={15}
                >
                  {strings('UserInfo.address')}
                </Text>
                <TextInput
                  allowFontScaling={false}
                  style={{
                    fontSize: 15,
                    fontWeight: 'bold',
                    padding: 0,
                    borderBottomWidth: 1,
                  }}
                  value={profile ? profile.address : ''}
                  onChangeText={(text) =>
                    setProfile({ ...profile, address: text })
                  }
                />
              </Block>
            </Block>
          </Block>
          <Block center padding={[0, 10]} flex={false} margin={[10, 0, 0, 0]}>
            <Button green onPress={() => onPressSave()} style={Style.button}>
              {loadingSave ? (
                <ActivityIndicator size="small" color="white" />
              ) : (
                <Text
                  allowFontScaling={false}
                  bold
                  white
                  center
                  style={{ padding: 10 }}
                >
                  {strings('UserInfo.save')}
                </Text>
              )}
            </Button>
            <Button
              primary
              onPress={() => {
                navigation.navigate(Screens.CHANGE_PASSWORD_USER)
              }}
              style={Style.button}
            >
              <Text
                allowFontScaling={false}
                bold
                white
                center
                style={{ padding: 10 }}
              >
                {strings('UserInfo.changePassword')}
              </Text>
            </Button>
          </Block>
        </ScrollView>
      </Block>
      <DateTimePickerModal
        isVisible={openDateTime}
        mode="date"
        onConfirm={(birthDay) => {
          setOpenDateTime(false)
          if (birthDay >= moment()) {
            setErr(strings('UserInfo.msgDate'))
          } else {
            profile.birthDay = moment(birthDay).format('YYYYMMDD')
            setProfile({
              ...profile,
              birthDay: moment(birthDay).format('YYYYMMDD'),
            })
          }
        }}
        onCancel={() => setOpenDateTime(false)}
        date={
          profile && profile.birthDay != ''
            ? new Date(moment(profile.birthDay, 'YYYYMMDD').format())
            : new Date()
        }
      />
      <PopupCamera />
    </Block>
  )
}

export default UserInfoScreen
