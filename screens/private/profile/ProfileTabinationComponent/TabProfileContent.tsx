import { View, Text, ScrollView } from 'react-native'
import React from 'react'
import TabContent from '../../../../component/common/TabContent'
import { styles } from '../style'

const TabProfileContent = () => {
    return (
        <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.container}>
            <TabContent />
            <TabContent />
            <TabContent />
            <TabContent />
            <TabContent />
            <TabContent />
            <TabContent />
            <TabContent />
        </ScrollView>
    )
}

export default TabProfileContent