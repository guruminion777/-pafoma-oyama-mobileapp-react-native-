import React, { useState } from 'react'
import { TouchableOpacity, Text, View, Modal, Dimensions, Image } from 'react-native'
import { useTheme } from '@/Theme'
import FontAwesome from 'react-native-vector-icons/FontAwesome'
import ImageView from "react-native-image-viewing";
import { Config } from '@/Config'

const { height, width } = Dimensions.get('window')

const SimpleWithImageModal = ({ showPopUp, setShowPopUp, title, message, image }) => {
  const { Common, Fonts, Gutters, Layout, Colors, BackgroundColors, BorderColors } = useTheme()
  const [visible, setIsVisible] = useState(false);
  const images = [
    {
      uri: Config.IMAGE_URL + image,
    },
  ];
  
  return (
    <Modal visible={showPopUp} transparent={true} animationType={'slide'}>
      <View style={[Layout.fill, Layout.center]}>
        <View style={[Layout.fullSize, Layout.positionAbsolute, BackgroundColors.text, { opacity: 0.5 }]} />
        <View
          style={[{ width: width * 0.9 }, BackgroundColors.white, BorderColors.blueBoder2, Common.smallBorderRadius]}
        >
          <View
            style={[
              Layout.row,
              Gutters.smallVPadding,
              BackgroundColors.blue,
              {
                borderTopLeftRadius: 5,
                borderTopRightRadius: 5,
                alignItems: 'center',
                justifyContent: 'center',
              },
            ]}
          >
            <Text allowFontScaling={false} style={[Fonts.textSmall, Fonts.textBold, Fonts.textWhite]}>
              { title }
            </Text>
            <TouchableOpacity
              style={{ position: 'absolute', right: 10, padding: 5 }}
              onPress={() => setShowPopUp(false)}
            >
              <FontAwesome name="close" size={24} color={Colors.white} />
            </TouchableOpacity>
          </View>
          <View style={[Gutters.largeVMargin, Gutters.tinyBMargin, Gutters.largeHPadding, { alignItems: 'center', justifyContent: 'center',
  }]}>
            {image != null && image != '' ? (
              <TouchableOpacity onPress={() => setIsVisible(true)}>
                <Image style={[{ width:120, height:120, }]} source={{ uri: Config.IMAGE_URL + image }} />
              </TouchableOpacity>
            ) : null}
            
            {message != null && message != '' ? (
              <Text style={(Fonts.textRegular, { marginTop: 20, marginBottom: 10 })}>
              { message }
              </Text>
            ) : null }
           
          </View>
          <TouchableOpacity
            onPress={() => setShowPopUp(false)}
            style={Gutters.regularVMargin}
          >
            <View style={[Common.button.base, Gutters.smallMargin, BackgroundColors.blue]}>
              <Text allowFontScaling={false} style={[Fonts.textRegular, Fonts.textWhite]}>
                閉じる
              </Text>
            </View>
          </TouchableOpacity>
        </View>
      <ImageView
              images={images}
              imageIndex={0}
              visible={visible}
              onRequestClose={() => setIsVisible(false)}
            />
      </View>
    </Modal>
  )
}

export default SimpleWithImageModal
