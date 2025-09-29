import React from 'react'
import {
  TouchableOpacity,
  Text,
  View,
  Modal,
  ScrollView,
  Dimensions,
} from 'react-native'
import { useTheme } from '@/Theme'
import { useTranslation } from 'react-i18next'
import MaterialIcons from 'react-native-vector-icons/MaterialIcons'
import Loading from './Loading'
const { height, width } = Dimensions.get('window')
const BaseModal = ({
  isOpen,
  title,
  bodyModal,
  footerModal,
  onSave,
  onCancel,
  useScrollView,
  titleStyle,
  transparent,
  textOk,
  textCancel,
  isNotification,
  bodyStyle,
  footerStyle,
  message,
  isSuccess,
  hiddenFooter,
  isLoading = false,
}) => {
  const { t } = useTranslation()
  const {
    Common,
    BorderColors,
    BackgroundColors,
    Layout,
    Colors,
    Gutters,
    MetricsSizes,
    Fonts,
  } = useTheme()

  const styleBody = [
    // Gutters.smallVMargin,
    // Gutters.tinyHPadding,
    // BackgroundColors.blue,
    // isNotification && onSave
    //   ? {
    //       height: 80,
    //       maxHeight: '60%',
    //       // ...Layout.justifyContentCenter
    //     }
    //   : null,
  ]
  const styleFooter = [
    {
      ...Layout.justifyContentCenter,
      // ...Gutters.regularHPadding,
      // height: 50,
      borderTopColor: Colors.blue,
      borderTopWidth: 1,
    },
  ]
  const styleTextOk = [Gutters.smallVPadding, Fonts.textSmall]
  const styleTextCancel = [Gutters.smallVPadding, Fonts.textSmall]
  const styleButtonSave = [
    {
      ...Layout.center,
      width: '50%',
      height: 40,
      // borderRightWidth: 1,
      borderRightColor: Colors.blue,
    },
    isNotification && onSave
      ? { ...Layout.fullWidth, borderRightWidth: 0 }
      : null,
  ]

  const renderBody = () => {
    return (
      <View style={styleBody}>
        {useScrollView ? (
          <ScrollView>{bodyModal ? bodyModal() : null}</ScrollView>
        ) : bodyModal ? (
          bodyModal()
        ) : (
          // <View style={isNotification ? Layout.center : Gutters.smallLPadding}>
          <View style={Layout.center}>
            <Text
              style={[
                Fonts.textSmall,
                Fonts.textBold,
                Gutters.largeVMargin,
                Gutters.smallMargin,
              ]}
            >
              {message}
            </Text>
          </View>
        )}
      </View>
    )
  }

  const renderFooter = () => {
    return (
      <View style={styleFooter}>
        {footerModal ? (
          footerModal()
        ) : (
          <View
            style={[
              Layout.rowCenter,
              // Layout.justifyContentAround,
              // Gutters.smallPadding,
            ]}
          >
            {onSave ? (
              <TouchableOpacity onPress={() => onSave()}>
                <View
                  style={[
                    {
                      width: isNotification && onSave ? width : width * 0.45,
                    },
                    // BackgroundColors.blue,
                    Layout.center,
                  ]}
                >
                  <Text style={styleTextOk}>{textOk ? textOk : t('yes')}</Text>
                </View>
              </TouchableOpacity>
            ) : null}
            {onCancel ? (
              <TouchableOpacity onPress={() => onCancel()}>
                <View
                  style={[
                    {
                      width: width * 0.45,
                      borderLeftWidth: 1,
                      borderLeftColor: Colors.blue,
                      // borderWidth: 1.5,
                      // borderColor: Colors.blue,
                    },
                    // Common.smallBorderRadius,
                    // BackgroundColors.yellow,
                    Layout.center,
                  ]}
                >
                  <Text style={styleTextCancel}>
                    {textCancel ? textCancel : t('cancel')}
                  </Text>
                </View>
              </TouchableOpacity>
            ) : // <View style={{ ...Layout.center, width: '50%', height: 40 }}>
            //   <TouchableOpacity onPress={() => onCancel()}>
            //     <Text style={styleTextCancel}>
            //       {textCancel ? textCancel : t('cancel')}
            //     </Text>
            //   </TouchableOpacity>
            // </View>
            null}
          </View>
        )}
      </View>
    )
  }

  return (
    <Modal
      visible={isOpen}
      animationType={!isLoading ? 'slide' : 'none'}
      transparent={transparent || true}
    >
      <View
        style={[
          Layout.fullSize,

          Layout.center,
          Layout.positionAbsolute,
          BackgroundColors.text,
          { opacity: 0.4 },
        ]}
        activeOpacity={0}
      ></View>
      <View
        style={[
          Layout.fill,
          Layout.center,
          // Layout.justifyContentCenter,
          // BackgroundColors.blue,
          // { width: width * 0.6 },
          // Gutters.regularTMargin,
        ]}
      >
        {isLoading ? (
          <Loading color={ Colors.blue }/>
        ) : (
          <View
            style={[
              {
                borderWidth: 2,
                borderColor: Colors.blue,
                // margin: MetricsSizes.regular + 5,
                borderRadius: 10,
                backgroundColor: Colors.white,
                shadowColor: Colors.black,
                shadowOffset: {
                  width: 0,
                  height: 2,
                },
                shadowOpacity: 0.25,
                shadowRadius: 4,
                // elevation: MetricsSizes.tiny,

                ...Gutters.smallTPadding,
                width: '90%',
              },
              hiddenFooter ? { paddingTop: 0 } : {},
            ]}
          >
            {title ? <Text style={titleStyle}>{title}</Text> : null}
            {renderBody()}
            {!hiddenFooter && renderFooter()}
          </View>
        )}
      </View>
      <View />
    </Modal>
  )
}

export default BaseModal
