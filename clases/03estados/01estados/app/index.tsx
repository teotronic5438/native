import { View, Text, Button, StyleSheet } from "react-native";
import { Link } from "expo-router";

export default function Home() {
  return (
    <View style={styles.container}>

      <Text style={styles.title}>🏠 Home</Text>

      <Link href="/perfil" asChild>
        <Button title="Ir a Perfil" />
      </Link>

      <Link href="/contacto" asChild>
        <Button title="Ir a Contacto" />
      </Link>
      
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    gap: 10,
  },
  title: {
    fontSize: 24,
    marginBottom: 20,
  },
});

// Esta es la pantalla principal
// Se muestra cuando se abre la aplicacion
// Se puede navegar a otras pantallas desde aqui
