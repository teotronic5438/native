import { View, Text, StyleSheet, Image } from 'react-native'
import React from 'react'

const Clase02 = () => {
    return (
        <View>
            <Text>Hola mundo</Text>
            {/* <View style={{ backgroundColor: "red", width: 100, height: 50, borderRadius: 10, justifyContent: "center", alignItems: "center" }}> */}
            <View style={styles.container} onLayout={(event) => {
                console.log("layout", event.nativeEvent.layout)
            }}>
                <Text>Con fondo rojo</Text>
            </View>
            <View style={[styles.box, { backgroundColor: "red" }]}>
                <Text>Con fondo rojo</Text>
            </View>
            {/* Imagen con archivo web */}
            <Image source={{ uri: "https://reactnative.dev/img/tiny_logo.png" }} style={{ width: 100, height: 100 }} />

            {/* Imagen con archivo local */}
            <Image source={require("../assets/elias/nami.jpeg")} style={{ width: 500, height: 500 }} resizeMode="contain" />
        </View>
    )
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        flexDirection: "column",
        justifyContent: "center",
        alignItems: "center",
        width: "100%",
        padding: 20,
        borderWidth: 1,
        borderColor: "black",
        borderRadius: 10,
    },
    box: {
        margin: 10,
        width: 100,
        height: 50,
        borderRadius: 10,
        justifyContent: "center",
        alignItems: "center",
    }
})

export default Clase02