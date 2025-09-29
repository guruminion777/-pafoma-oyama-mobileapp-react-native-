import React from 'react'
import { TouchableOpacity, View, Text, StyleSheet } from 'react-native'
import Entypo from 'react-native-vector-icons/Entypo'

Entypo.loadFont()
const Checkbox = ({
  checked = false,
  checkHandle,
  borderColor,
  checkedColor,
}) => {
  return (
    <TouchableOpacity
      onPress={checkHandle}
      style={{
        ...styles.container,
        borderColor: checked ? checkedColor : borderColor,
        backgroundColor: checked ? checkedColor : 'white',
      }}
    >
      {checked && <Entypo name="check" size={16} color="white" />}
    </TouchableOpacity>
  )
}

const styles = StyleSheet.create({
  container: {
    borderWidth: 2,
    width: 20,
    height: 20,
    borderRadius: 4,
    justifyContent: 'center',
    alignItems: 'center',
  },
})

export default Checkbox
