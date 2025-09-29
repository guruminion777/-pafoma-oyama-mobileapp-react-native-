import { StyleSheet } from 'react-native'

export default (Common, Fonts, Gutters, Layout, BackgroundColors, Images) => {
  return StyleSheet.create({
    titleContainer: {
      ...Layout.center,
      ...Gutters.smallPadding,
      ...BackgroundColors.orange1,
    },
    remainText: {
      ...Fonts.textSmall,
      ...Fonts.textRed,
      ...Fonts.textBold,
      ...Gutters.tinyVMargin,
    },
    numberPointText: {
      ...Fonts.titleSmall,
      ...Fonts.textRed,
      ...Gutters.regularLMargin,
    },
    unitText: {
      ...Fonts.textRegular,
      ...Fonts.textRed,
      ...Fonts.textBold,
      ...Layout.positionAbsolute,
      right: -15,
      bottom: 3,
    },
    pointInputLable: {
      ...Layout.justifyContentFlexEnd,
      ...Gutters.smallBMargin,
      ...Gutters.smallLMargin,
    },
    iconWrapper: {
      ...Layout.row,
      ...Layout.justifyContentAround,
      ...Gutters.smallTMargin,
    },
    iconSelected: {
      ...Fonts.textTiny,
      ...Gutters.smallTMargin,
      ...Fonts.textBold,
      ...Fonts.textBlue,
    },
    icon: {
      ...Fonts.textTiny,
      ...Gutters.smallTMargin,
    },
  })
}
