import { StyleSheet, Text, View } from 'react-native'
import React, { ReactNode } from 'react'
import { commonStyles } from './style';

interface TabLabelProps {
    title?: string;
    focused?: boolean;
    children?: ReactNode
}

const TabLabel: React.FC<TabLabelProps> = ({ title, focused, children }) => {
    return (
        <View>
            <Text style={[commonStyles.tabLabelStyle, focused ? commonStyles.tabLabelActiveText : commonStyles.tabLabelInactiveText]}>
                {title ? title : children}
            </Text>

        </View>
    )
}

export default TabLabel