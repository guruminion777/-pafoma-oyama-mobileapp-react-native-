import React, { useState, useRef } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import {
  View,
  ActivityIndicator,
  Text,
  TextInput,
  TouchableOpacity,
  NativeModules,
  Dimensions,
  Alert,
  Image,
} from 'react-native'
import { useTheme } from '@/Theme'
import { useTranslation } from 'react-i18next'
import { Brand, BaseModal } from '@/Components'
import { ScrollView } from 'react-native-gesture-handler'
import { UserServices } from '@/Services/UserServices'
import { Header } from '@/Components'
import { WebView } from 'react-native-webview'
const { width, height } = Dimensions.get('window')
const RegisterContainer = ({ navigation }) => {
  const { t } = useTranslation()
  const {
    Common,
    Fonts,
    Gutters,
    BorderColors,
    Images,
    BackgroundColors,
    Layout,
    Colors,
  } = useTheme()
  const [name, onChangeName] = React.useState('')
  const [surname, onChangeSurname] = React.useState('')
  const [content, onChangeContent] = React.useState('')
  const [email, onChangeEmail] = React.useState('')
  const [password, onChangePassword] = React.useState('')
  const [rePassword, onChangeRePassword] = React.useState('')
  const [isOpenMoDal, setIsOpenMoDal] = useState(false)
  const [isError, setIsError] = useState(false)
  const [messageError, setMessageError] = useState()
  let webViewRef = null

  const Button = ({ text, onPress }) => {
    return (
      <TouchableOpacity style={Layout.fullWidth} onPress={onPress}>
        <View style={[Common.button.rounded, Gutters.smallVMargin]}>
          <Text
            allowFontScaling={false}
            style={[Fonts.textRegular, Fonts.textWhite]}
          >
            {t(text)}
          </Text>
        </View>
      </TouchableOpacity>
    )
  }

  const register = async () => {
    // webViewRef.injectJavaScript(`
    //   document.getElementById('input_comp-le2bfjld').value = '${email}';
    //   document.getElementById('input_comp-le2bfjm1').value = '${password}';
    //   document.getElementById('input_comp-le2bfjm8').value = '${email}';
    //   document.getElementById('textarea_comp-le2bfjmc1').value = '${email}';
    //   document.getElementsByClassName('kuTaGy zKbzSQ')[0].click();
    //   `)
    const reg = /^\S+@\S+\.\S+$/
    var err = ''
    if (name === '') {
      err = t('名をご記入ください')
    } else if (surname === '') {
      err = t('姓をご記入ください')
    } else if (email === '') {
      err = t('メールアドレスをご記入ください')
    } else if (!reg.test(email)) {
      err = t('msgEmailType')
    }
    if (err === '') {
      webViewRef.injectJavaScript(`
      document.getElementById('input_comp-le2bfjld').value = '${name}';
      document.getElementById('input_comp-le2bfjm1').value = '${surname}';
      document.getElementById('input_comp-le2bfjm8').value = '${email}';
      document.getElementById('textarea_comp-le2bfjmc1').value = '${content}';
      document.getElementsByClassName('kuTaGy zKbzSQ')[0].click();
      `)
      setMessageError(
        'パスワードはメールアドレスに送信されました。アカウント登録を完了するには、メールを確認してください。'
      )
      setIsOpenMoDal(true)
    } else {
      setMessageError(err)
      setIsError(true)
      // Alert.alert(err)
    }
  }

  return (
    <View style={[Layout.fill, BackgroundColors.white]}>
      <Header
        isShowBack
        title={t('register1')}
      // rightIcon
      // iconName={Images.luckyOpinion}
      />
      <WebView
        source={{ uri: 'https://direction0876.wixsite.com/oyama/blank-2' }}
        ref={(ref) => (webViewRef = ref)}
        javaScriptEnabled={true}
        onMessage={(event) => { }}
      />
      {/* <View
        style={[
          BackgroundColors.white,
          // Layout.fill,
          // { width: '100%', height: '30%', position: 'absolute' },
        ]}
      >
        <ScrollView showsVerticalScrollIndicator={false}>
          <View
            style={[BackgroundColors.white, { height: 200 }, Layout.center]}
          >
            <Image
              style={{
                width: 100,
              }}
              source={Images.logo}
              resizeMode={'contain'}
            />
          </View>
          <View
            style={[
              Common.container,
              Gutters.largeBMargin,
              BackgroundColors.white,
            ]}
          >
            <Text
              allowFontScaling={false}
              style={[Fonts.titleSmall, Gutters.regularBMargin]}
            >
              {t('register')}
            </Text>
            <View>
              <View
                style={[
                  Layout.rowHCenter,
                  Layout.justifyContentBetween,
                  BackgroundColors.white,
                ]}
              >
                <View>
                  <Text allowFontScaling={false} style={[Fonts.textSmall]}>
                    {t('名 *')}
                  </Text>
                  <TextInput
                    allowFontScaling={false}
                    style={[Common.textInput, { width: width * 0.45 }]}
                    value={name}
                    onChangeText={onChangeName}
                    // keyboardType="email-address"
                  />
                </View>
                <View>
                  <Text allowFontScaling={false} style={[Fonts.textSmall]}>
                    {t('姓 *')}
                  </Text>
                  <TextInput
                    allowFontScaling={false}
                    style={[Common.textInput, { width: width * 0.45 }]}
                    value={surname}
                    onChangeText={onChangeSurname}
                    // keyboardType="email-address"
                  />
                </View>
              </View>
              <Text style={[Fonts.textSmall]}>{t('メールアドレス *')}</Text>
              <TextInput
                allowFontScaling={false}
                style={[Common.textInput]}
                value={email}
                onChangeText={onChangeEmail}
                keyboardType="email-address"
                // secureTextEntry={true}
              />
              <Text allowFontScaling={false} style={[Fonts.textSmall]}>
                {t('お問い合わせ内容')}
              </Text>
              <TextInput
                allowFontScaling={false}
                style={Common.textInput}
                value={content}
                onChangeText={onChangeContent}
                // secureTextEntry={true}
              />
            </View>
          </View>
          <View
            style={[Layout.fill, Gutters.smallHMargin, BackgroundColors.white]}
          >
            <Button text="register" onPress={register} />
            <Text
              allowFontScaling={false}
              style={[
                Fonts.textSmall,
                Gutters.regularHMargin,
                Fonts.textCenter,
              ]}
            >
              {t('or')}
            </Text>
            <TouchableOpacity onPress={() => navigation.goBack()}>
              <View
                style={[
                  Common.button.rounded,
                  Gutters.smallVMargin,
                  { backgroundColor: Colors.grey },
                ]}
              >
                <Text
                  allowFontScaling={false}
                  style={[Fonts.textSmall, Fonts.textWhite]}
                >
                  {t('back')}
                </Text>
              </View>
            </TouchableOpacity>
          </View>
          <View style={[{ height: 200 }, BackgroundColors.white]} />
        </ScrollView>
      </View> */}
      <BaseModal
        isNotification
        isOpen={isOpenMoDal}
        message={messageError}
        onSave={() => {
          setIsOpenMoDal(false)
          navigation.goBack()
        }}
      />
      <BaseModal
        isNotification
        isOpen={isError}
        message={messageError}
        onSave={() => {
          setIsError(false)
          // navigation.goBack()
        }}
      />
    </View>
  )
}

export default RegisterContainer
