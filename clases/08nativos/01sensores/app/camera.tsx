import { useRef, useState } from "react";
import { CameraType, CameraView, useCameraPermissions } from "expo-camera";
import {
    View,
    Text,
    StyleSheet,
    TouchableOpacity,
    Alert,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { useSafeAreaInsets } from "react-native-safe-area-context";

export default function CameraScreen() {
    const [facing, setFacing] = useState<CameraType>("back");
    const [permission, requestPermission] = useCameraPermissions();
    const cameraRef = useRef<CameraView>(null);
    const insets = useSafeAreaInsets();

    // 1. Permisos aún no cargados
    if (!permission) {
        return (
            <View style={styles.container}>
                <Text>CameraScreen</Text>
            </View>
        );
    }

    // 2. Permiso denegado
    if (!permission.granted) {
        return (
            <View style={styles.messagecontainer}>
                <Text style={styles.messageTitulo}>
                    Permiso de cámara requerido
                </Text>
                <Text style={styles.messageText}>
                    Necesitamos permiso para acceder a la cámara
                </Text>
                <TouchableOpacity
                    onPress={requestPermission}
                    style={styles.button}
                >
                    <Text style={styles.buttonText}>Solicitar permiso</Text>
                </TouchableOpacity>
            </View>
        );
    }

    // Alternar cámara
    const toggleCameraFacing = () => {
        setFacing((current) =>
            current === "back" ? "front" : "back"
        );
    };

    // Tomar foto
    const takePicture = async () => {
        if (cameraRef.current) {
            try {
                const photo = await cameraRef.current.takePictureAsync();
                Alert.alert("Foto tomada", "Foto tomada correctamente");
                console.log(photo);
            } catch (error) {
                console.log(error);
                Alert.alert("Error", "Error al tomar la foto");
            }
        }
    };

    return (
        <View style={styles.container}>
            <CameraView
                ref={cameraRef}
                style={styles.camera}
                facing={facing}
            >
                <View
                    style={[
                        styles.controls,
                        { bottom: insets.bottom + 30 }, // 🔥 clave
                    ]}
                >
                    {/* Botón cambiar cámara */}
                    <TouchableOpacity
                        onPress={toggleCameraFacing}
                        style={styles.flipButton}
                    >
                        <Ionicons
                            name="camera-reverse-outline"
                            size={32}
                            color="white"
                        />
                    </TouchableOpacity>

                    {/* Botón sacar foto */}
                    <TouchableOpacity
                        onPress={takePicture}
                        style={styles.captureButton}
                    >
                        <View style={styles.innerCircle} />
                    </TouchableOpacity>
                </View>
            </CameraView>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
    },

    camera: {
        flex: 1,
    },

    // CONTROLES
    controls: {
        position: "absolute",
        width: "100%",
        flexDirection: "row",
        justifyContent: "space-around",
        alignItems: "center",
    },

    flipButton: {
        width: 60,
        height: 60,
        borderRadius: 30,
        backgroundColor: "rgba(0,0,0,0.4)",
        justifyContent: "center",
        alignItems: "center",
    },

    captureButton: {
        width: 80,
        height: 80,
        borderRadius: 40,
        borderWidth: 5,
        borderColor: "white",
        justifyContent: "center",
        alignItems: "center",
    },

    innerCircle: {
        width: 60,
        height: 60,
        borderRadius: 30,
        backgroundColor: "white",
    },

    // MENSAJES
    messagecontainer: {
        flex: 1,
        justifyContent: "center",
        alignItems: "center",
        padding: 20,
    },

    messageTitulo: {
        fontSize: 20,
        fontWeight: "700",
        marginBottom: 10,
        textAlign: "center",
    },

    messageText: {
        fontSize: 16,
        textAlign: "center",
        marginBottom: 20,
    },

    button: {
        backgroundColor: "#4ECDC4",
        padding: 12,
        borderRadius: 8,
    },

    buttonText: {
        color: "#FFFFFF",
        fontSize: 16,
        fontWeight: "600",
    },
});