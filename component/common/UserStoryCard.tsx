import { View, Text, Image } from 'react-native'
import React from 'react'
import { userstoryitem } from './type'
import { commonStyles } from './style'
import UserProfileImg from './UserProfileImg'

const UserStoryCard = ({ item }: userstoryitem) => {

  return (
    <View style={commonStyles.container}>
      <UserProfileImg profileImage={item?.profileImage} />
      <Text style={commonStyles.username}>{item?.firstName}</Text>
    </View>
  )
}

export default UserStoryCard