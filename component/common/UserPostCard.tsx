import { View, Text, TouchableOpacity, Image } from 'react-native'
import React from 'react'
import { userpostitem } from './type'
import UserProfileImg from './UserProfileImg'
import { commonStyles } from './style'
import { faEllipsisH } from '@fortawesome/free-solid-svg-icons'
import { faHeart,faComment,faBookmark} from '@fortawesome/free-regular-svg-icons'
import { FontAwesomeIcon } from '@fortawesome/react-native-fontawesome'
import PostIconCard from './PostIconCard'

const UserPostCard = ({ item }: userpostitem) => {
    return (
        <View style={commonStyles.userPostContainer}>
            <View style={commonStyles.userPostDetailsWrapper}>
                <View style={commonStyles.userDetailsContainer}>
                    <UserProfileImg profileImage={item?.profileImage} imgDimension={48} />
                    <View>
                        <Text style={commonStyles.userPostnameStyle}>{item?.firstName} {item?.lastName}</Text>
                        <Text style={commonStyles.userLocationStyle}>{item?.location}</Text>
                    </View>
                </View>
                <View>
                    <TouchableOpacity>
                        <FontAwesomeIcon icon={faEllipsisH} size={24} color='#79869F' />
                    </TouchableOpacity>
                </View>
            </View>
            <View style={commonStyles.userpostImgWrapper}>
                <Text>
                <Image style={commonStyles.userpostImg} source={item?.image} />
                </Text>
            </View>
            <View style={commonStyles.userPostActionContainer}>
                <PostIconCard icon={faHeart} value={item?.likes} />
                    <PostIconCard icon={faComment} value={item?.comments} />
                        <PostIconCard icon={faBookmark} value={item?.bookmarks}/>
            </View>
        </View>
    )
}

export default UserPostCard