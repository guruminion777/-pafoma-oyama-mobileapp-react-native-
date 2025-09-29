import { StyleSheet, Dimensions } from 'react-native'
const { height, width } = Dimensions.get('window')
export default (
  Common,
  Fonts,
  Gutters,
  Layout,
  Images,
  Colors,
  BackgroundColors,
  BorderColors
) => {
  return StyleSheet.create({
    renderItem: {
      ...Gutters.regularPadding,
      ...Layout.row,
      ...Layout.scrollSpaceBetween,
      ...Layout.rowHCenter,
      ...BorderColors.greyBoder2,
      ...Gutters.smallMargin,
      ...Common.smallBorderRadius,
    },
    btnItem: {
      ...Common.button.rounded,
      ...BorderColors.greyBoder2,
      ...Layout.shadow,
    },
    btnChangePass: {
      width: width * 0.3,
      borderRadius: 10,
      ...Gutters.smallVPadding,
      ...Layout.center,
      ...BackgroundColors.green,
    },
    btnSave: {
      width: width * 0.4,
      borderRadius: 10,
      ...Gutters.smallPadding,
      ...Layout.center,
      ...BackgroundColors.green,
    },
    rowCustom: {
      ...Gutters.smallMargin,
      ...Fonts.textCenter,
      ...Fonts.textBold,
      ...Fonts.textWhite,
    },
    popUp1: {
      ...Layout.fullSize,
      ...Layout.positionAbsolute,
      ...BackgroundColors.text,
      opacity: 0.5
    },
    popUp2: {
      width: width * 0.9,
      ...BackgroundColors.white,
      ...BorderColors.blueBoder2,
      ...Common.smallBorderRadius,
    },
    popUp3: {
      ...BackgroundColors.blue,
      ...Layout.center,
      ...Gutters.smallVPadding,
      borderRadius: 5
    },
    popUp4: {
      ...Layout.row,
      ...Gutters.smallPadding,
      ...BorderColors.greyBorderBottom2,
      ...Gutters.largeHMargin,
      ...Layout.center,
    },
    textPopUp: {
      ...Fonts.textSmall,
      ...Fonts.textBold,
      color: Colors.red3
    },
    textItemLarge: {
      ...Fonts.textCenter,
      ...Fonts.textBold,
      ...Fonts.textSmall,
      ...Gutters.largeTMargin,
      color: Colors.blue
    },
    viewText: {
      ...Layout.row,
      ...Gutters.smallPadding,
      ...BorderColors.greyBorderBottom2,
      ...Gutters.largeHMargin,
      ...Layout.center,
    }
  })
}
