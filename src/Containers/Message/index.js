import React, { useState } from 'react'
import ScreenName from '@/Navigators/Navigators'
import {
  View,
  Text,
  TextInput,
  FlatList,
  TouchableOpacity,
  Alert,
} from 'react-native'
import { useTheme } from '@/Theme'
import { useTranslation } from 'react-i18next'
import { Header, ListMessageItem } from '@/Components'
import { ScrollView } from 'react-native-gesture-handler'
import { UserServices } from '@/Services/UserServices'

const MessageContainer = ({ navigation }) => {
  const { t } = useTranslation()
  const { Common, Fonts, Gutters, Layout, Colors, Images } = useTheme()

  const listMessage = [
    {
      day: '12 .05 .2022',
      title: 'homeSlogan',
      color: Colors.success,
    },
    {
      day: '12 .05 .2022',
      title: 'point',
      color: Colors.text,
    },
    {
      day: '12 .05 .2022',
      title: 'point',
      color: Colors.text,
    },
    {
      day: '12 .05 .2022',
      title: 'point',
      color: Colors.text,
    },
    {
      day: '12 .05 .2022',
      title: 'point',
      color: Colors.text,
    },
    {
      day: '12 .05 .2022',
      title: 'homeSlogan',
      color: Colors.text,
    },
    {
      day: '12 .05 .2022',
      title: 'point',
      color: Colors.text,
    },
    {
      day: '12 .05 .2022',
      title: 'point',
      color: Colors.text,
    },
    {
      day: '12 .05 .2022',
      title: 'point',
      color: Colors.text,
    },
    {
      day: '12 .05 .2022',
      title: 'point',
      color: Colors.text,
    },
    {
      day: '12 .05 .2022',
      title: 'point',
      color: Colors.text,
    },
  ]
  return (
    <View style={Layout.fill}>
      <Header rightIcon isShowBack title={t('message')} />

      <View style={Layout.fill}>
        <FlatList
          showsVerticalScrollIndicator={false}
          data={listMessage}
          keyExtractor={(item, index) => index.toString()}
          renderItem={({ item }) => (
            <ListMessageItem
              listMessageItem={item}
              onPress={() =>
                navigation.navigate(ScreenName.MESSAGE_DETAIL, item)
              }
            />
          )}
        />
      </View>
    </View>
  )
}

export default MessageContainer
