import { View, Text, TouchableOpacity } from 'react-native'
import React from 'react'
import { FontAwesomeIcon } from '@fortawesome/react-native-fontawesome'
import { postCardIconProps } from './type'
import { commonStyles } from './style'

const PostIconCard = ({ icon, size = 18, color = '#79869F',value }: postCardIconProps) => {
    return (
        <View style={commonStyles.postActionInfoWrapper}>
            <TouchableOpacity>
                <FontAwesomeIcon icon={icon} size={size} color={color} />
            </TouchableOpacity>
            <Text style={commonStyles.postActionInfoText}>{value}</Text>
        </View>
    )
}

export default PostIconCard