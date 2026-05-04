import { ScrollView, StyleSheet, Text, TouchableOpacity, View } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { useRouter } from "expo-router";

export default function Index() {

  const router = useRouter();

  // CAPABILITIES PARA "CAMARA, AUDIO, SENSORES Y UBICACION"
  const capabilities = [
    {
      id: "camera",
      title: "Cámara",
      icon: "camera",
      color: "#FF5733",
      description: "Tomar fotos y grabar videos",
    },
    {
      id: "audio",
      title: "Audio",
      icon: "mic",
      color: "#4ECDC4",
      description: "Grabar audio",
    },
    {
      id: "sensors",
      title: "Sensores",
      icon: "hardware-chip", // 👈 RECOMENDADO
      color: "#5DADE2",
      description: "Acelerómetro y giroscopio",
    },
    {
      id: "location",
      title: "Ubicación",
      icon: "location",
      color: "#4ECDC4",
      description: "Grabar audio",
    },
  ]

  return(
<ScrollView style={styles.container}>
  <View style={styles.header}>
    <Text style={styles.title}>Capacidades nativas</Text>
    <Text style={styles.subtitle}>
      Selecciona una capacidad para probarla
    </Text>
  </View>

  <View style={styles.list}>
    {capabilities.map((capability) => (
      <TouchableOpacity key={capability.id} style={styles.card} onPress={() => router.push(`/${capability.id}` as any)}>

        {/* ICONO CON FONDO */}
        <View
          style={[
            styles.iconContainer,
            { backgroundColor: capability.color + "20" }, // color suave
          ]}
        >
          <Ionicons
            name={capability.icon as any}
            size={24}
            color={capability.color}
          />
        </View>

        {/* TEXTO */}
        <View style={styles.textContainer}>
          <Text style={styles.cardTitle}>{capability.title}</Text>
          <Text style={styles.cardDescription}>
            {capability.description}
          </Text>
        </View>

      </TouchableOpacity>
    ))}
  </View>
</ScrollView>
  );
}



const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F5F6FA",
    paddingHorizontal: 16,
    paddingTop: 20,
  },

  header: {
    marginBottom: 20,
  },

  title: {
    fontSize: 22,
    fontWeight: "700",
    color: "#1E1E1E",
    marginBottom: 4,
  },

  subtitle: {
    fontSize: 14,
    color: "#7A7A7A",
  },

  list: {
    gap: 12,
  },

  card: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#FFFFFF",
    borderRadius: 16,
    padding: 16,

    // sombra iOS
    shadowColor: "#000",
    shadowOpacity: 0.05,
    shadowRadius: 8,
    shadowOffset: { width: 0, height: 2 },

    // sombra Android
    elevation: 3,
  },

  iconContainer: {
    width: 50,
    height: 50,
    borderRadius: 12,
    justifyContent: "center",
    alignItems: "center",
    marginRight: 14,
  },

  textContainer: {
    flex: 1,
  },

  cardTitle: {
    fontSize: 16,
    fontWeight: "600",
    color: "#1E1E1E",
  },

  cardDescription: {
    fontSize: 13,
    color: "#9A9A9A",
    marginTop: 2,
  },
});