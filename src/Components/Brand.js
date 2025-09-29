import React from 'react'
import PropTypes from 'prop-types'
import { View, Image } from 'react-native'
import { useTheme } from '@/Theme'

const Brand = ({ height, width, mode }) => {
  const { Layout, Images } = useTheme()

  return (
    <View style={{ height, width }}>
      <View style={[Layout.center]}>
        <Image
          style={{
            // height: '90%',
            width: 100,
          }}
          source={Images.logo}
          resizeMode={mode}
        />
      </View>
    </View>
  )
}

Brand.propTypes = {
  height: PropTypes.number,
  mode: PropTypes.oneOf(['contain', 'cover', 'stretch', 'repeat', 'center']),
  width: PropTypes.number,
}

Brand.defaultProps = {
  height: 250,
  mode: 'contain',
  width: 200,
}

export default Brand
