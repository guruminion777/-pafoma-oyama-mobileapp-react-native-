import { StyleSheet } from 'react-native'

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
    totalWrapper: {
      ...Common.smallBorderRadius,
      ...BorderColors.blueBoder2,

      ...Layout.fill,
      height: 100,
      overflow: 'hidden',
      ...Gutters.tinyHMargin,
    },
    totalTitleWrapper: {
      backgroundColor: Colors.blue,
      flex: 2,
      ...Layout.center,
    },
    totalTitleLastWrapper: {
      backgroundColor: Colors.blue,
      flex: 2,
      ...Layout.center,
    },
    totalPointWrapper: {
      flex: 3,
      ...Layout.center,
      // borderRightWidth: 2,
      // borderColor: Colors.blue,
    },
    totalPointLastWrapper: {
      flex: 3,
      ...Layout.center,
    },
    chartNoteWrapper: {
      ...BorderColors.greyBoder2,
      ...Common.smallBorderRadius,
      ...Layout.rowHCenter,
      ...Layout.justifyContentAround,
      borderStyle: 'dashed',
      height: 50,
    },
  })
}
