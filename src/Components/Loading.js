import React from 'react'
import { ActivityIndicator } from 'react-native'
import { useTheme } from '@/Theme'

const Loading = ({ color, size, style }) => {
  const { Colors } = useTheme()

  return (
    <ActivityIndicator
      color={color || Colors.darkGray}
      size={size || 'large'}
      style={style}
    />
  )
}

export default Loading
