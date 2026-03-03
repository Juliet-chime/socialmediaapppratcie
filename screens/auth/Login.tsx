import React from 'react';
import { View, ImageBackground, Text, StyleSheet } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

const LoginScreen = () => {
    const insets = useSafeAreaInsets();

    return (
        // 1. ImageBackground covers 100% of the screen hardware
        <ImageBackground
            source={require('./assets/login-bg.png')}
            style={styles.fullScreen}
        >
            {/* 2. Use insets to push content away from the Dynamic Island/Notch */}
            <View style={{
                flex: 1,
                paddingTop: insets.top,
                paddingBottom: insets.bottom
            }}>
                <View style={styles.content}>
                    <Text>Welcome Back</Text>
                    {/* Your Input fields and Login buttons */}
                </View>
            </View>
        </ImageBackground>
    );
};

const styles = StyleSheet.create({
    fullScreen: { flex: 1 },
    content: { flex: 1, justifyContent: 'center', paddingHorizontal: 20 }
});
