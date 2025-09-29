import React, { useState } from 'react'
import { View, Text, TextInput, TouchableOpacity } from 'react-native'
import { useTheme } from '@/Theme'
import { useTranslation } from 'react-i18next'
import { ScrollView } from 'react-native-gesture-handler'
import ScreenName from '@/Navigators/Navigators'
import { UserServices } from '@/Services/UserServices'
import { ModalLoading, BaseModal } from '@/Components'

const ForgetPassword = ({ navigation }) => {
  const { t } = useTranslation()
  const { Common, Fonts, Gutters, Layout, BackgroundColors } = useTheme()
  const [email, onChangeEmail] = useState('')
  const [loading, setLoading] = useState(false)
  const [messageError, setMessageError] = useState()
  const [isOpenMoDal, setIsOpenMoDal] = useState(false)
  const Button = ({ text, onPress }) => {
    return (
      <TouchableOpacity style={Layout.fullWidth} onPress={onPress}>
        <View style={[Common.button.rounded, Gutters.smallVMargin]}>
          <Text allowFontScaling={false} style={[Fonts.textSmall, Fonts.textWhite]}>
            {t(text)}
          </Text>
        </View>
      </TouchableOpacity>
    )
  }

  const resetPass = async () => {
    const reg = /^\w+([\.-]?\w+)*@\w+([\.-]?\w+)*(\.\w{2,3})+$/
    var err = ''
    if (email === '') {
      err = t('msgEmptyEmail')
    } else if (!reg.test(email)) {
      err = t('msgEmailType')
    }
    if (err === '') {
      if(loading) {
        return
      }
      setLoading(true)
      await UserServices.forgotPassword(email)
        .then(res => {
          setLoading(false)
          if (res.success) {
            onChangeEmail('')
            navigation.navigate(ScreenName.CHANGE_PASSWORD_OTP)
          } else {
            setMessageError(res.message)
            setIsOpenMoDal(true)
          }
        })
        .catch(error => {
          setLoading(false)
          setMessageError(error.message)
          setIsOpenMoDal(true)
        })
    } else {
      setMessageError(err)
      setIsOpenMoDal(true)
    }
  }

  return (
    <View style={[Layout.fill, BackgroundColors.white]}>
      <ScrollView showsVerticalScrollIndicator={false}>
        <View style={[Layout.fill, Layout.center, Gutters.largeVMargin]}>
          <Text allowFontScaling={false} style={[Fonts.titleSmall, Gutters.regularBMargin]}>
            {t('resetPassTitle')}
          </Text>
        </View>
        <View style={[Common.container, Gutters.largeBMargin]}>
          <View>
            <Text allowFontScaling={false} style={Fonts.textSmall}>
              {t('email')}
            </Text>
            <TextInput
              allowFontScaling={false}
              style={Common.textInput}
              value={email}
              onChangeText={onChangeEmail}
              keyboardType="email-address"
            />
          </View>
        </View>
        <View style={[Layout.fill, Gutters.smallHMargin, Layout.center]}>
          <Button text="resetPassButtonText" onPress={resetPass} />
          <TouchableOpacity onPress={() => navigation.navigate(ScreenName.LOGIN)} style={Gutters.largeVMargin}>
            <Text allowFontScaling={false} style={Fonts.textSmall}>
              {t('back')}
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

export default ForgetPassword
