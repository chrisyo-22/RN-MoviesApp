//Loading component

import { View, Text, StyleSheet, ActivityIndicator } from "react-native";


export default function LoadingCom() {

    return (
        <View style={styles.container}>
            <ActivityIndicator size="large" color="#0000ff" />
            <Text style={styles.text}> You Immersive Awaits...</Text>
        </View>
    )
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        flexDirection: 'row'
    }
})
