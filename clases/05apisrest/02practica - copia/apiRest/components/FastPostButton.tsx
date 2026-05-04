import { API_URL } from "@/constants/api";
import { Alert } from "react-native";
import { Button } from "react-native-paper";

type Props = {
  onFinish?: () => void;
};

export const FastPostButton = ({ onFinish }: Props) => {

    const handleCreateUser = async () => {
        try {
            const nuevoUsuario = {
                id: Date.now(),
                name: "Usuario Rapido",
                username: "userrapido",
                email: "usuario.rapido@gmail.com",
                phone: "11-1111-1111",
                website: "userrapido.com"
            };

            const response = await fetch(API_URL, {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify(nuevoUsuario)
            });

            if (!response.ok) {
                throw new Error("Error al crear el usuario");
            }
            Alert.alert("Usuario creado exitosamente");
            if (onFinish) onFinish();

        } catch (error) {
            alert("No se pudo crear registro");
            console.error(error);
        }
    };

    return (
        <Button
            mode="contained"
            onPress={handleCreateUser}
            style={{ margin: 16 }}
        >
            Agregar usuario rapido
        </Button>
    );
};