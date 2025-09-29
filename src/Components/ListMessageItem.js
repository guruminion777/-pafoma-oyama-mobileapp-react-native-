import React from 'react'
import { View, StyleSheet, TouchableOpacity, Text } from 'react-native'
import { useTheme } from '@/Theme'
import { useTranslation } from 'react-i18next'
const ListMessageItem = ({ listMessageItem, onPress }) => {
  const { Common, Fonts, Layout, Colors } = useTheme()
  const { t } = useTranslation()
  const styles = StyleSheet.create({
    item: {
      borderBottomWidth: 2,
      paddingBottom: 10,
      borderBottomColor: Colors.grey,
      margin: 20,
    },
  })
  return (
    <View style={styles.item}>
      <View style={{ paddingLeft: 10 }}>
        <TouchableOpacity onPress={onPress}>
          <Text
            allowFontScaling={false}
            style={[{ color: listMessageItem.color, textAlign: 'right' }]}
          >
            {t(listMessageItem.day)}
          </Text>
          <Text
            allowFontScaling={false}
            style={[{ color: listMessageItem.color }, Fonts.textRegular]}
          >
            {t(listMessageItem.title)}
          </Text>
          <Text
            allowFontScaling={false}
            style={[{ color: listMessageItem.color }, Fonts.textSmall]}
          >
            {t(listMessageItem.title)}
          </Text>
        </TouchableOpacity>
      </View>
    </View>
  )
}

export default ListMessageItem
