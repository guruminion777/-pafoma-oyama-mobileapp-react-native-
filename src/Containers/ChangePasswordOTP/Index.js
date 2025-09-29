import React, { useState } from 'react'
import { View, Text, TextInput, TouchableOpacity, Alert } from 'react-native'
import { useTheme } from '@/Theme'
import { useTranslation } from 'react-i18next'
import { ScrollView } from 'react-native-gesture-handler'
import ScreenName from '@/Navigators/Navigators'
import { UserServices } from '../../Services/UserServices'
import { ModalLoading } from '@/Components'

const ChangePasswordOTP = ({ navigation }) => {
  const { t } = useTranslation()
  const { Common, Fonts, Gutters, BackgroundColors, Layout } = useTheme()
  const [password, onChangePassword] = React.useState('')
  const [rePassword, onChangeRePassword] = React.useState('')
  const [otp, onChangeOtp] = React.useState('')
  const [loading, setLoading] = useState(false)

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
    var err = ''
    if (password === '') {
      err = t('msgEmptyPassword')
    } else if (password.length < 6) {
      err = t('msgLengthPassword')
    } else if (otp === '') {
      err = t('msgMissOTP')
    } else if (rePassword !== password) {
      err = t('msgPasswordNotSame')
    }
    if (err === '') {
      if(loading) {
        return
      }
      setLoading(true)
      await UserServices.changePassword(otp, password, rePassword)
        .then(res => {
          setLoading(false)
          if (res.success) {
            onChangePassword('')
            onChangeRePassword('')
            onChangeOtp('')
            navigation.navigate(ScreenName.LOGIN)
          } else {
            Alert.alert(res.message)
          }
        })
        .catch(error => {
          setLoading(false)
          Alert.alert(error.message)
        })
    } else {
      Alert.alert(err)
    }
  }

  return (
    <View style={[Layout.fill, BackgroundColors.white]}>
      <ScrollView showsVerticalScrollIndicator={false}>
        <View style={[Layout.fill, Layout.center, Gutters.largeVMargin]}>
          <Text allowFontScaling={false} style={[Fonts.titleSmall, Gutters.regularBMargin]}>
            {t('changePassTitle')}
          </Text>
          <Text allowFontScaling={false} style={[Fonts.textSmall, Gutters.regularMargin, { textAlign: 'center' }]}>
            {t('changePassMessage')}
          </Text>
        </View>
        <View style={[Common.container, Gutters.smallBMargin]}>
          <View>
            <Text allowFontScaling={false} style={Fonts.textSmall}>
              {t('password')}
            </Text>
            <TextInput
              allowFontScaling={false}
              style={Common.textInput}
              value={password}
              onChangeText={onChangePassword}
              secureTextEntry={true}
            />
            <Text allowFontScaling={false} style={Fonts.textSmall}>
              {t('rePassword')}
            </Text>
            <TextInput
              allowFontScaling={false}
              style={Common.textInput}
              value={rePassword}
              onChangeText={onChangeRePassword}
              secureTextEntry={true}
            />
            <Text allowFontScaling={false} style={Fonts.textSmall}>
              {t('OTP')}
            </Text>
            <TextInput
              allowFontScaling={false}
              style={Common.textInput}
              value={otp}
              onChangeText={onChangeOtp}
              keyboardType="numeric"
            />
          </View>
        </View>
        <View style={[Layout.fill, Gutters.smallHMargin, Layout.center]}>
          <Button allowFontScaling={false} text="changePassTitle" onPress={resetPass} />
          <TouchableOpacity onPress={() => navigation.navigate(ScreenName.LOGIN)} style={Gutters.largeVMargin}>
            <Text allowFontScaling={false} style={Fonts.textSmall}>
              {t('back')}
            </Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
      <ModalLoading modalVisible={loading} />
    </View>
  )
}

export default ChangePasswordOTP
