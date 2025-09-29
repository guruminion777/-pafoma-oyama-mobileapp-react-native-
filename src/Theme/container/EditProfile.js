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
    avatar: {
      width: 130,
      height: 130,
      backgroundColor: Colors.grey,
      borderRadius: 100,
    },
    btnEdit: {
      width: width * 0.3,
      borderRadius: 10,
      ...Gutters.smallVPadding,
      ...Layout.center,
      ...BackgroundColors.green,
    },
    btnEdit1: {
      width: width * 0.3,
      borderRadius: 10,
      ...Gutters.smallVPadding,
      ...Layout.center,
      ...BackgroundColors.blue,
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
    btnSave1: {
      width: width * 0.4,
      borderRadius: 10,
      ...Gutters.smallPadding,
      ...Layout.center,
      ...BackgroundColors.blue,
    },
  })
}
