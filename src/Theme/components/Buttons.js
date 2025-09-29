import { StyleSheet } from 'react-native'

export default function ({ Colors, Gutters, Layout }) {
  const base = {
    ...Layout.center,
    ...Gutters.largeHPadding,
    height: 40,
    backgroundColor: Colors.blue,
    borderRadius: 10,
  }
  const rounded = {
    ...base,
    borderRadius: 20,
  }
  const disabled = {
    ...base,
    backgroundColor: Colors.grey,
  }

  return StyleSheet.create({
    base,
    disabled,
    rounded,
    outline: {
      ...base,
      backgroundColor: Colors.transparent,
      borderWidth: 2,
      borderColor: Colors.blue,
    },
    outlineRounded: {
      ...rounded,
      backgroundColor: Colors.transparent,
      borderWidth: 2,
      borderColor: Colors.blue,
    },
    buttonCustom: {
      ...base,
      height: 60,
    },
  })
}
