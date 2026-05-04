import React, { useState } from "react";
import { ScrollView, Text, View, Image, TextInput, StyleSheet, KeyboardAvoidingView, Platform } from "react-native";
// 1. Importa KeyboardAvoidingView y Platform

export default function Index() {
  const [name, setName] = useState("")


  // contentContainerStyle: ¡Ojo acá! En un ScrollView, los estilos de diseño (como el padding) no se ponen en la
  // propiedad style, sino en contentContainerStyle para que afecten a todo el contenido que se desplaza.
  return (
    // 2. Envuelve todo en el KeyboardAvoidingView
    <KeyboardAvoidingView
      style={{ flex: 1 }}
      behavior={Platform.OS === "ios" ? "padding" : "height"}
    >
      <ScrollView contentContainerStyle={styles.container}>

        <Text style={styles.title}>Bienvenido a mi App</Text>

        <Image
          source={require("../assets/perfil/elias.png")}
          style={styles.image}
        />

        <TextInput
          style={styles.input}
          placeholder="Escribe tu nombre"
          value={name}
          onChangeText={setName}
        />

        <View style={styles.box}>
          <Text style={styles.text}>
            {name ? `Hola, ${name}` : 'Escribe tu nombre arriba'}
          </Text>

        </View>

      </ScrollView>
    </KeyboardAvoidingView>
  );
}

// StyleSheet: Es una herramienta que optimiza tus estilos, enviándolos al motor nativo
//  de una sola vez en lugar de hacerlo en cada renderizado.
const styles = StyleSheet.create({
  container: { padding: 20, alignItems: 'center' },
  title: { fontSize: 20, fontWeight: 'bold', marginBottom: 10 },
  image: { width: 300, height: 300, marginBottom: 20, borderRadius: 150 },
  input: { borderWidth: 1, borderColor: "#ccc", padding: 8, width: '80%', marginBottom: 20 },
  box: { padding: 15, backgroundColor: '#f0f0f0', borderRadius: 5 },
  text: { fontSize: 16 },
});

// * StyleSheet.create: Crea un objeto con tus reglas.
// * padding: 20: Agrega espacio interno. Nota que no lleva unidad (px). React Native usa "puntos de densidad" (dp), 
// lo que hace que se vea igual en una pantalla de 4" que en una de 6.7".
// * alignItems: 'center': Centra los elementos de forma horizontal (en el eje secundario).