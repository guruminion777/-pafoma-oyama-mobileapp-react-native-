import React from 'react'
import { View, TextInput, TouchableOpacity } from 'react-native'
import { useTheme } from '@/Theme'
import FontAwesome from 'react-native-vector-icons/FontAwesome'
import { useTranslation } from 'react-i18next'

const Search = ({ onChangeText, value, deleteText, onSubmit }) => {
  const { Layout, Common, BorderColors, BackgroundColors, Fonts, Gutters, Colors } = useTheme()
  const { t } = useTranslation()

  return (
    <View style={[Layout.row, BorderColors.blueBoder2, Common.smallBorderRadius, Gutters.smallMargin]}>
      <TextInput
        allowFontScaling={false}
        style={[Layout.fill, Fonts.textSmall, Gutters.regularPadding]}
        value={value}
        onChangeText={onChangeText}
        placeholder={t('search')}
      />
      {deleteText && (
        <TouchableOpacity onPress={deleteText} style={[Layout.center, Gutters.regularPadding]}>
          <FontAwesome name="close" size={25} color={Colors.grey} />
        </TouchableOpacity>
      )}
      <TouchableOpacity
        onPress={() => onSubmit && onSubmit()}
        style={[Layout.center, BackgroundColors.blue, Gutters.regularPadding, Common.tinyBorderRadius]}
      >
        <FontAwesome name="search" size={20} color={Colors.white} />
      </TouchableOpacity>
    </View>
  )
}

Search.defaultProps = {}

export default Search
