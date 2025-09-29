/**
 * This file contains all application's style relative to fonts
 */
import { StyleSheet } from 'react-native'

/**
 *
 * @param Theme can be spread like {Colors, NavigationColors, Gutters, Layout, Common, ...args}
 * @return {*}
 */
export default function ({ FontSize, Colors, FontsFamily }) {
  return StyleSheet.create({
    textTiny: {
      fontSize: FontSize.tiny,
      color: Colors.text,
      // ...FontsFamily.fontSFProDisplayThin
    },
    textSmall: {
      fontSize: FontSize.small,
      color: Colors.text,
      // ...FontsFamily.fontSFProDisplayThin
    },
    textRegular: {
      fontSize: FontSize.regular,
      color: Colors.text,
      // ...FontsFamily.fontSFProDisplayThin
    },
    textLarge: {
      fontSize: FontSize.large,
      color: Colors.text,
      // ...FontsFamily.fontSFProDisplayThin
    },
    textBold: {
      fontWeight: 'bold',
    },
    titleTiny: {
      fontSize: FontSize.tiny * 2,
      fontWeight: 'bold',
      color: Colors.text,
    },
    titleSmall: {
      fontSize: FontSize.small * 2,
      fontWeight: 'bold',
      color: Colors.text,
      // ...FontsFamily.fontSFProDisplayMedium
    },
    titleRegular: {
      fontSize: FontSize.regular * 2,
      fontWeight: 'bold',
      color: Colors.text,
      // ...FontsFamily.fontSFProDisplayMedium
    },
    titleLarge: {
      fontSize: FontSize.large * 2,
      fontWeight: 'bold',
      color: Colors.text,
      // ...FontsFamily.fontSFProDisplayMedium
    },
    title: {
      fontSize: FontSize.small * 2,
      fontWeight: 'bold',
      color: Colors.white,
      // ...FontsFamily.fontSFProDisplayMedium
    },
    subTitle: {
      fontSize: FontSize.small,
      color: Colors.white,
      fontWeight: 'bold',
      // ...FontsFamily.fontSFProDisplayMedium
    },
    textCenter: {
      textAlign: 'center',
    },
    textJustify: {
      textAlign: 'justify',
    },
    textLeft: {
      textAlign: 'left',
    },
    textRight: {
      textAlign: 'right',
    },
    italic: {
      fontStyle: 'italic',
    },
    underline: {
      textDecorationLine: 'underline',
    },
    textWhite: {
      color: Colors.white,
    },
    textBlue: {
      color: Colors.blue,
    },
    textRed1: {
      color: Colors.red3,
    },
    textYellow: {
      color: Colors.yellow,
    },
    textBase: { color: Colors.text },
    textBold: {
      fontWeight: 'bold',
    },
  })
}
