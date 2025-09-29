import { StyleSheet } from 'react-native'
import normalize from 'react-native-normalize'

export default function ({ Colors, Gutters, Layout, FontSize }) {
  const base = {
    ...Layout.rowCenter,
    ...Gutters.smallHPadding,
    height: normalize(50, 'height'),
    // backgroundColor: Colors.primary,
  }

  return StyleSheet.create({
    base,
    headerLeft: {
      width: '20%',
      alignItems: 'flex-start',
      paddingLeft: 0,
    },
    headerCenter: {
      width: '60%',
    },
    headerRight: {
      width: '20%',
      alignItems: 'flex-end',
    },
    title: {
      fontSize: normalize(FontSize.small),
      textAlign: 'center',
      fontWeight: 'bold',
      color: Colors.green,
    },
    border: {
      borderBottomWidth: 2,
      borderBottomColor: Colors.grey,
    },
  })
}
