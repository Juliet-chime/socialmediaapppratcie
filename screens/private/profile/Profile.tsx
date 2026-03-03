import { View, Text, ScrollView, Image, TouchableOpacity } from 'react-native'
import React from 'react'
import { SafeAreaView } from 'react-native-safe-area-context'
import SafeareaViewLayout from '../../../component/common/SafeareaViewLayout'
import { generalStyles } from '../../../component/style'
import { styles } from './style'
import UserProfileDetails from '../../../component/common/UserProfileDetails'
import { MyProfileTabs } from '../../../RootNavigation'
import { createMaterialTopTabNavigator } from '@react-navigation/material-top-tabs'
import Photos from './Photos'
import Videos from './Videos'
import Saved from './Saved'

const Profile = () => {
  return (
    <SafeareaViewLayout>
      <ScrollView contentContainerStyle={generalStyles.flexGrow}>
        <View style={styles.profileViewWrapper}>

          <View style={styles.imgBlock}>
            <View style={styles.imgWrapper}>
              <Image source={require('../../../assets/images/default_profile.png')} style={styles.imgstyle} />
            </View>
          </View>
          <View>
            <Text style={styles.nameStyle}>Chime Juliet Somtochukwu</Text>
          </View>
        </View>

        <View style={styles.profileStatWrapper}>
          <UserProfileDetails value='45' title='Following' />
          <View style={styles.profileStatBorder} />
          <UserProfileDetails value='30M' title='Followers' />
          <View style={styles.profileStatBorder} />
          <UserProfileDetails value='100' title='Posts' />
        </View>
        <View style={styles.profileTabWrapper}>
          <MyProfileTabs />
        </View>
      </ScrollView>


    </SafeareaViewLayout>

  )
}

export default Profile