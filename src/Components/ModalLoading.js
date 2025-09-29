import React from 'react'
import PropTypes from 'prop-types'
import { View, Image, Modal, ActivityIndicator } from 'react-native'
import { useTheme } from '@/Theme'

const ModalLoading = ({ modalVisible }) => {
  const { Layout, Images, Colors } = useTheme()
  return (
    <Modal transparent={true} visible={modalVisible}>
      <View style={[Layout.fill, Layout.center]}>
        <ActivityIndicator size="large" color={Colors.grey1} />
      </View>
    </Modal>
  )
}

ModalLoading.propTypes = {
  modalVisible: PropTypes.bool,
}

ModalLoading.defaultProps = {
  modalVisible: false,
}

export default ModalLoading
