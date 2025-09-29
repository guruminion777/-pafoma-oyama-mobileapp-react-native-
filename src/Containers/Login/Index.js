import React, { useState, useEffect } from 'react'
import { View, Text, TextInput, TouchableOpacity, BackHandler, Alert, Image, Linking } from 'react-native'
import { useTheme } from '@/Theme'
import { useTranslation } from 'react-i18next'
import { ModalLoading, BaseModal } from '@/Components'
import { ScrollView } from 'react-native-gesture-handler'
import { UserServices } from '@/Services/UserServices'
import { saveToken, saveIdMe } from '@/Utils/Storage'
import Ionicons from 'react-native-vector-icons/Ionicons'
import ScreenName from '@/Navigators/Navigators'
import { useNavigation } from '@react-navigation/native'
import { getEmail, saveEmail } from '@/Utils/Storage'

const LoginContainer = () => {
  const { t } = useTranslation()
  const navigation = useNavigation()
  const { Common, Fonts, Gutters, BackgroundColors, Layout, Colors, Images } = useTheme()
  const [email, onChangeEmail] = React.useState('')
  const [password, onChangePassword] = React.useState('')
  const [loading, setLoading] = useState(false)
  const [messageError, setMessageError] = useState()
  const [isOpenMoDal, setIsOpenMoDal] = useState(false)
  const [passwordVisible, setPasswordVisible] = useState(true)

  useEffect(() => {
    getEmail().then(value => {
      onChangeEmail(value)
    })
  }, [])

  useEffect(() => {
    const backHandler = BackHandler.addEventListener('hardwareBackPress', () => {
      BackHandler.exitApp()
    })
    return () => backHandler.remove()
  }, [navigation])

  const Button = ({ text, onPress }) => {
    return (
      <TouchableOpacity style={Layout.fullWidth} onPress={onPress}>
        <View style={[Common.button.rounded, Gutters.smallVMargin]}>
          <Text allowFontScaling={false} style={[Fonts.textRegular, Fonts.textWhite]}>
            {t(text)}
          </Text>
        </View>
      </TouchableOpacity>
    )
  }

  const login = async () => {
    const reg = /^\w+([\.-]?\w+)*@\w+([\.-]?\w+)*(\.\w{2,3})+$/
    var err = ''
    if (email === '') {
      err = t('msgEmptyEmail')
    } else if (!reg.test(email)) {
      err = t('msgEmailType')
    } else if (password === '') {
      err = t('msgEmptyPassword')
    } else if (password.length < 6) {
      err = t('msgLengthPassword')
    }
    if (err === '') {
      setLoading(true)
      try {
        await UserServices.login(email, password).then(res => {
          if (res.success) {
            saveEmail(email)
            saveToken(res.data.access_token)
            UserServices.getRole().then(roleRes => {
              if (roleRes.success) {
                saveIdMe(roleRes.data.id.toString())
              }
              navigation.navigate(ScreenName.HOME)
              setLoading(false)
            })
          } else {
            setLoading(false)
            setTimeout(() => {
              setMessageError(res.message)
              setIsOpenMoDal(true)
            }, 100)
          }
        })
      } catch (error) {
        setLoading(false)
        setTimeout(() => {
          Alert.alert(error.message)
        }, 500)
      }
    } else {
      setMessageError(err)
      setIsOpenMoDal(true)
    }
  }

  return (
    <View style={[Layout.fill, BackgroundColors.white]}>
      <ScrollView showsVerticalScrollIndicator={false}>
        <View style={[Layout.fill, Layout.center, Gutters.largeTMargin]}>
          <Image style={{ width: '80%', height: 200 }} source={Images.logoNew} resizeMode={'contain'} />
        </View>
        <View style={[Common.container, Gutters.tinyVMargin]}>
          <View>
            <Text allowFontScaling={false} style={Fonts.textSmall}>
              {t('id')}
            </Text>
            <TextInput
              allowFontScaling={false}
              style={Common.textInput}
              value={email}
              onChangeText={onChangeEmail}
              keyboardType="email-address"
            />
            <Text allowFontScaling={false} style={Fonts.textSmall}>
              {t('password')}
            </Text>
            <View style={[Common.textInput, Layout.rowCenter, Layout.justifyContentAround]}>
              <TextInput
                allowFontScaling={false}
                style={[Fonts.textBase, { width: '90%' }]}
                // maxLength={40}
                value={password}
                onChangeText={onChangePassword}
                secureTextEntry={passwordVisible}
              />
              <TouchableOpacity
                onPress={() => {
                  setPasswordVisible(!passwordVisible)
                }}>
                <Ionicons name={passwordVisible ? 'eye-off-outline' : 'eye-outline'} size={28} color={Colors.grey1} />
              </TouchableOpacity>
            </View>
          </View>
        </View>
        <View style={[Layout.fill, Gutters.smallHMargin, Layout.center]}>
          <Button text="login" onPress={login} />
          <TouchableOpacity
            onPress={() => navigation.navigate(ScreenName.FORGET_PASSWORD)}
            style={Gutters.largeTMargin}>
            <Text allowFontScaling={false} style={Fonts.textSmall}>
              {t('forgetPassword')}
            </Text>
          </TouchableOpacity>
          <TouchableOpacity
            onPress={async () => {
              await Linking.openURL('https://service.pafoma.app/contact/')
            }}
            style={Gutters.largeTMargin}>
            <Text allowFontScaling={false} style={Fonts.textSmall}>
              {t('register1')}
            </Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
      <ModalLoading modalVisible={loading} />
      <BaseModal
        isNotification
        isOpen={isOpenMoDal}
        message={messageError}
        onSave={() => {
          setIsOpenMoDal(false)
        }}
        // onCancel={() => {
        //   setIsOpenConfirm(false)
        // }}
      />
    </View>
  )
}

export default LoginContainer
