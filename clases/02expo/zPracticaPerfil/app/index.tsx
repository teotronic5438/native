import { useState } from "react";
import { SafeAreaView } from "react-native-safe-area-context";   // mas confiable, el otro deprecado
import { KeyboardAvoidingView, ScrollView, View, Platform, StyleSheet, Image, Text, TextInput, Button } from "react-native";
// para que el teclado no se sobreponga con el contenido

export default function Index() {
  const [mensaje, setMensaje] = useState("");

  const handleMessage = () => {
    if (mensaje.trim() === "") {
      alert("Por favor, escriba un mensaje");
      return;
    }
    alert("Mensaje enviado: " + mensaje);
    setMensaje("");
  };

  return (
    <SafeAreaView style={styles.safe}>

      <KeyboardAvoidingView
        behavior={Platform.OS === "ios" ? "padding" : "height"}
        style={{ flex: 1 }}
      >
        <ScrollView contentContainerStyle={styles.scroll} keyboardShouldPersistTaps="handled">

          <View style={styles.container}>
            <Image
              source={require("../assets/perfil/elias.png")}
              style={styles.image}
            />
            <Text style={styles.name}>Elias Orihuela Torres</Text>
            <Text style={styles.subtitle}>Desarrollador de Software</Text>

            <View style={styles.bioContainer}>
              <Text style={styles.bio}>
                Técnico electrónico con más de 10 años de experiencia y
                actualmente estudiante de desarrollo de software. Apasionado por
                la tecnología, el desarrollo móvil y la creación de soluciones
                eficientes.
              </Text>
            </View>

            <View style={styles.card}>
              <Text style={styles.label}>Deje su mensaje:</Text>
              <TextInput
                style={styles.input}
                placeholder="Escriba un mensaje"
                value={mensaje}
                onChangeText={setMensaje}
              />
              <View style={styles.buttonContainer}>
                <Button
                  title="Enviar"
                  onPress={handleMessage}
                />
              </View>
            </View>



            {/* <Text style={styles.footer}>Desarrollado por Elias Orihuela Torres</Text> */}
            <Text style={styles.footer}> Curso React Native - UTN Buenos Aires</Text>

          </View>


        </ScrollView>

      </KeyboardAvoidingView>

    </SafeAreaView>
  );
}


const styles = StyleSheet.create({
  safe: {
    flex: 1,
    backgroundColor: "#f2f2f2",
  },
  scroll: {
    flexGrow: 1,
    // justifyContent: "center",
    alignItems: "center",
  },
  container: {
    alignItems: "center",
    padding: 20,
    paddingTop: 5,
    width: "100%"
  },
  image: {
    width: 200,
    height: 200,
    borderRadius: 100,
    borderWidth: 2,
    borderColor: "#000",
  },
  name: {
    fontSize: 26,
    fontWeight: "bold",
    marginTop: 20,
    textAlign: "center",
    color: "#1e3a8a",
  },
  subtitle: {
    fontSize: 18,
    color: "#666",
    textAlign: "center",
  },
  section: {
    fontWeight: "bold",
    marginBottom: 5,
  },
    bioContainer: {
    width: "100%",
    marginTop: 10,
    padding: 10,
    backgroundColor: "#fff",
    borderRadius: 10,

    shadowColor: "#000",
    shadowOpacity: 0.08,
    shadowRadius: 5,
    shadowOffset: { width: 0, height: 2 },
    elevation: 2,
  },

  bio: {
    fontSize: 14,
    color: "#333",
    textAlign: "center",
    lineHeight: 20,
  },
  card: {
    width: "100%",
    marginTop: 20,
    alignItems: "flex-start",
    padding: 20,
    backgroundColor: "#ffffff",
    borderRadius: 12,

    shadowColor: "#000",
    shadowOpacity: 0.1,
    shadowRadius: 6,
    shadowOffset: { width: 0, height: 3 },

    elevation: 3,
  },
  label: {
    fontWeight: "bold",
    marginBottom: 5,
  },
  buttonContainer: {
    width: "100%",
    alignItems: "center",
    marginTop: 10,
  },
  input: {
    width: "100%",
    borderWidth: 1,
    borderColor: "#ccc",
    padding: 10,
    marginTop: 20,
    marginBottom: 10,
    borderRadius: 5,
    maxWidth: 300,
    alignSelf: "center",
  },
  footer: {
    marginTop: 20,
    fontWeight: "bold",
    fontSize: 12,
    color: "gray",
  }
});
