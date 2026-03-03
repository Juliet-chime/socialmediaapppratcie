import { View, Text, Image } from 'react-native'
import React from 'react'
import { commonStyles } from './style'

const UserProfileImg = ({ profileImage, imgDimension = 65 }
    : { profileImage?: any; imgDimension?: number }
) => {
    return (
        <View style={[commonStyles.imageWrapper, { borderRadius: imgDimension }]}>
            <Image style={[{ width: imgDimension, height: imgDimension }]} source={profileImage} />
        </View>
    )
}

export default UserProfileImg