import { View, Text, TouchableOpacity } from 'react-native'
import React from 'react'
import { styles } from './style';
import { FontAwesomeIcon } from '@fortawesome/react-native-fontawesome'

type HeaderTitleProps = {
  title?: string;
  Icon?: any;
  onPress?:()=>void 
}
const HeaderTitle = ({ title='kkkkjk', Icon,onPress }: HeaderTitleProps) => {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>{title}</Text>
   <TouchableOpacity style={styles.iconWrapper} onPress={onPress}>
       <FontAwesomeIcon icon={Icon} style={styles.iconStyle} size={25} />
       <View style={styles.notificationWrapper}>
        <Text style={styles.notificationText}>2</Text>
       </View>
   </TouchableOpacity>
    </View>
  )
}

export default HeaderTitle