import { useState } from "react";
import { View, Text, TextInput, Button, StyleSheet } from "react-native";

export default function Contacto() {
  const [mensaje, setMensaje] = useState("");

  const enviar = () => {
    if (!mensaje.trim()) {
      return alert("Ingrese un mensaje");
    }

    alert("Mensaje enviado: " + mensaje);
    setMensaje("");
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>📩 Contacto</Text>

      <TextInput
        style={styles.input}
        placeholder="Escriba su mensaje"
        value={mensaje}
        onChangeText={setMensaje}
      />

      <Button title="Enviar" onPress={enviar} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    justifyContent: "center",
  },
  title: {
    fontSize: 24,
    marginBottom: 20,
    textAlign: "center",
  },
  input: {
    borderWidth: 1,
    borderColor: "#ccc",
    padding: 10,
    marginBottom: 10,
    borderRadius: 5,
  },
});