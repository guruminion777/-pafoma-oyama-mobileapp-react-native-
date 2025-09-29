import React, { useEffect, useState } from 'react'
import { TouchableOpacity, Image, Text, View } from 'react-native'
import PropTypes from 'prop-types'
import Icon from 'react-native-vector-icons/AntDesign'
import FontAwesome from 'react-native-vector-icons/FontAwesome'
import { useTheme } from '@/Theme'
import { useNavigation } from '@react-navigation/native'
import { PointServices } from '../Services/PointServices'
import { Config } from '../Config'
import ScreenName from '@/Navigators/Navigators'

const DEFAULT_STAFF_IMAGE = 'https://i.stack.imgur.com/l60Hf.png'

const Header = ({
  goBackAction,
  goBackData,
  onPressBack,
  iconName,
  iconHome,
  title,
  leftTitle,
  centerHeader,
  rightIcon,
  avataIcon,
  style,
  isShowBack,
  iconBack,
  leftIcon,
  leftIconColor,
  widthLeft,
  widthCenter,
  widthRight,
  isShowNav,
  onPressNav,
}) => {
  const navigation = useNavigation()
  const [staffImage, setStaffImage] = useState(DEFAULT_STAFF_IMAGE)
  const { Common, Gutters, Layout, BackgroundColors, Fonts, Colors } = useTheme()
  useEffect(() => {
    const unsubscribe = navigation.addListener('focus', () => {
      getPoint()
    })
    return unsubscribe
  }, [])
  const getPoint = async () => {
    await PointServices.getPoint()
      .then(res => {
        if (res.success) {
          if (res.data?.staff_info?.avatar != null) {
            console.log(Config.IMAGE_URL + res.data?.staff_info?.avatar)
            setStaffImage(Config.IMAGE_URL + res.data?.staff_info?.avatar)
          }
        } else {
          console.log(res.message)
        }
      })
      .catch(error => {
        console.log(error.message)
      })
  }
  const handleGoBack = () => {
    if (onPressBack) {
      onPressBack()
    } else {
      navigation.goBack()
    }
    if (goBackAction) {
      navigation.state.params[goBackAction](goBackData ? goBackData : null)
    }
  }

  const styleLeft = [Common.header.headerLeft, widthLeft ? { width: widthLeft } : null]
  const styleCenter = [Common.header.headerCenter, widthCenter ? { width: widthCenter } : null]
  const styleRight = [Common.header.headerRight, widthRight ? { width: widthRight } : null]

  return (
    <View style={[Common.header.base, style, isShowBack && { paddingLeft: 0 }, Common.header.border]}>
      <View style={styleLeft} center>
        {isShowBack && (
          <TouchableOpacity onPress={handleGoBack} style={Gutters.tinyPadding}>
            <Icon name={iconBack || 'left'} size={20} color={leftIconColor || Colors.black} />
          </TouchableOpacity>
        )}
        {isShowNav && (
          <TouchableOpacity onPress={onPressNav}>
            <View style={[Gutters.tinyMargin, { backgroundColor: Colors.transparent, height: 50, width: 50 }]}>
              <FontAwesome style={{ top: 7 }} name="bars" size={35} color={leftIconColor || Colors.grey2} />
            </View>
          </TouchableOpacity>
        )}
        {leftIcon}
      </View>
      <View style={[styleCenter, Layout.rowCenter]}>
        {leftTitle && (
          <Text
            allowFontScaling={false}
            style={[
              Fonts.textRegular,
              {
                left: -25,
                color: Colors.grey2,
                textAlign: 'left',
                fontWeight: 'bold',
              },
            ]}
            numberOfLines={1}>
            {leftTitle}
          </Text>
        )}
        {avataIcon && (
          <Image
            source={{ uri: avataIcon }}
            style={[{ width: 40, height: 40, borderRadius: 50 }, Gutters.tinyHMargin]}
          />
        )}
        {iconName && <Image style={[Layout.tinyLogo, Gutters.tinyHMargin]} source={iconName} tintColor={Colors.blue} />}
        {title && (
          <Text
            allowFontScaling={false}
            style={[
              Fonts.textRegular,
              {
                color: Colors.grey2,
                textAlign: 'center',
                fontWeight: 'bold',
              },
            ]}
            numberOfLines={1}>
            {title}
          </Text>
        )}
        {centerHeader}
        {iconHome && (
          <View style={BackgroundColors.transparent}>
            <Image
              style={{ width: 160 }}
              source={iconHome}
              // tintColor={Colors.blue}
              resizeMode="contain"
            />
          </View>
        )}
      </View>
      {rightIcon ? (
        <View style={styleRight} center>
          <TouchableOpacity
            onPress={() => {
              navigation.navigate(ScreenName.MY_PAGE)
            }}>
            <Image
              source={{ uri: staffImage }}
              style={{ width: 45, height: 45, borderRadius: 50 }}
              onError={e => setStaffImage(DEFAULT_STAFF_IMAGE)}
            />
          </TouchableOpacity>
        </View>
      ) : (
        <View style={styleRight} center>
          <TouchableOpacity onPress={() => {}}>
            <Image style={{ width: 45, height: 45, borderRadius: 50 }} />
          </TouchableOpacity>
        </View>
      )}
    </View>
  )
}

Header.propTypes = {
  title: PropTypes.string,
  leftTitle: PropTypes.string,
}

Header.defaultProps = {}

export default Header
