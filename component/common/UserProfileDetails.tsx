import { View, Text } from 'react-native'
import React from 'react'
import { commonStyles } from './style';

const UserProfileDetails = ({value,title}:{value:string;title:string}) => {
  return (
    <View style={[commonStyles.profileStatContainer]}>
      <Text style={commonStyles.profileCountStyle}>{value}</Text>
        <Text style={commonStyles.profileTitleStyle}>{title}</Text>
    </View>
  )
}

export default UserProfileDetails