import { StyleSheet, Dimensions } from 'react-native'
const { height, width } = Dimensions.get('window')
export default (Common, Fonts, Gutters, Layout, BackgroundColors, Colors) => {
  return StyleSheet.create({
    homeTitle: {
      ...BackgroundColors.blue,
      ...Layout.center,
      ...Layout.rowCenter,
      ...Layout.fill,
    },
    imageLogo: {
      width: width * 0.35,
      height: 100,
      resizeMode: 'stretch',
    },
  })
}
