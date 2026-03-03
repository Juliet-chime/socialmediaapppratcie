import { View, Text } from 'react-native'
import React, { ReactNode } from 'react'
import { useSafeAreaInsets } from 'react-native-safe-area-context';

const SafeareaViewLayout = ({ children }: { children?: ReactNode }) => {
    const insets = useSafeAreaInsets();
    return (
        <View
            style={{
                paddingTop: insets.top,
                paddingBottom: insets.bottom,
                flex:1
            }}
        >
            {children}
        </View>
    )
}

export default SafeareaViewLayout