import { StyleSheet } from 'react-native'

export default (Common, Fonts, Gutters, Layout, BackgroundColors, Colors) => {
  return StyleSheet.create({
    userWrapper: {
      ...Gutters.regularLMargin,
      ...Layout.fill,
      ...Layout.ColHcenter,
      ...Layout.justifyContentBetween,
    },
    remainText: {
      ...Fonts.textSmall,
      ...Fonts.textRed,
      ...Fonts.textBold,
      ...Gutters.tinyVMargin,
    },
    unitText: {
      ...Fonts.textRegular,
      ...Fonts.textRed,
      ...Fonts.textBold,
      ...Layout.positionAbsolute,
      right: -15,
      bottom: 4,
    },
  })
}
