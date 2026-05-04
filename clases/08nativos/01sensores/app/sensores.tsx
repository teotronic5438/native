import { ScrollView, StyleSheet, Text, View, TouchableOpacity } from "react-native";
import { Accelerometer  } from "expo-sensors";
import { Ionicons } from "@expo/vector-icons";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { useState, useEffect } from "react";

type SensorData = {
    x: number;
    y: number;
    z: number;
}

export default function SensoresScreen() {
    const [acelerometer, setAcelerometerData] = useState<SensorData | null>(null);

    const [isActive, setIsActive] = useState({
        acelerometer: false,
    });

    // los sensoners una vez que empiezan a leer informacion sigeun enviando datos
    // por lo que necesitamos un estado para saber si estan activos o no
    useEffect(() => {
        return () => {
            Accelerometer.removeAllListeners();
        }
    }, [])


    // Cada cuandos milisegundos queremos recibir datos => 100 ms
    // valores muy bajos como 10sm pueden saturar el bridge de react native
    Accelerometer.setUpdateInterval(100);

    Accelerometer.addListener((data) => {
        setAcelerometerData(data);
    })

    setIsActive(prev => ({ ...prev, accelerometer: true }))

    return (
        <ScrollView style={styles.container}>
            <View style={styles.header}>
                <Text style={styles.title}>Sensores del dispositivo</Text>
                <Text style={styles.subtitle}>
                    Activa un sensor para ver datos en tiempo real
                </Text>
            </View>

            {/* Acelerometro */}

            <View style={styles.card}>
                <View style={styles.cardHeader}>
                    <Ionicons name="phone-portrait"
                        size={24}
                        color="#5DADE2"
                    />
                    <Text style={styles.cardTitle}>Acelerómetro</Text>
                    {/* Funciona bajo la condicion de que el Acelerometro este activo */}
                    <View>
                        <View style={styles.activeDot}></View>
                        <Text style={styles.activeText}>Activo</Text>
                    </View>

                    {/* Infrmacion del Acelerometro */}
                    <Text style={styles.cardDescription}>
                        {data.x.toFixed(2)} m/s² (x)
                    </Text>
                    <Text style={styles.cardDescription}>
                        {data.y.toFixed(2)} m/s² (y)
                    </Text>
                    <Text style={styles.cardDescription}>
                        {data.z.toFixed(2)} m/s² (z)
                    </Text>
                </View>
            </View>
        </ScrollView>
    );
}

const styles = StyleSheet.create(
    {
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

        card: {
            backgroundColor: "#FFFFFF",
            borderRadius: 16,
            padding: 16,
            marginBottom: 12,

            // Sombra iOS
            shadowColor: "#000",
            shadowOpacity: 0.05,
            shadowRadius: 8,
            shadowOffset: { width: 0, height: 2 },

            // Sombra Android
            elevation: 3,
        },

        cardHeader: {
            flexDirection: "row",
            alignItems: "center",
            marginBottom: 12,
        },

        cardTitle: {
            fontSize: 16,
            fontWeight: "600",
            color: "#1E1E1E",
            marginLeft: 8,
            flex: 1,
        },

        activeDot: {
            width: 10,
            height: 10,
            borderRadius: 5,
            backgroundColor: "#2ECC71",
            marginRight: 6,
        },

        activeText: {
            fontSize: 12,
            color: "#2ECC71",
            fontWeight: "500",
        },

        cardDescription: {
            fontSize: 13,
            color: "#9A9A9A",
            marginLeft: 8,
            marginTop: 4,
        },
    }
)