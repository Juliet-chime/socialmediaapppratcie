import { Image, StyleSheet, Text, View } from 'react-native'
import React from 'react'
import { commonStyles } from './style'

const TabContent = () => {
  return (
    <View style={commonStyles.tabContentImageWrapper}>
  <Image resizeMode='contain' source={require('../../assets/images/default_post.png')} style={commonStyles.imgStyle}/>
    </View>
  )
}

export default TabContent