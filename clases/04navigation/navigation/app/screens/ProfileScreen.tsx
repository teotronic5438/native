import { Text } from "react-native-paper";
import ScreenWrapper from "../components/ScreenWrapper";
import { sharedStyles } from "../styles/sharedStyles";

export default function ProfileScreen() {
    return (
        <ScreenWrapper title="Perfil">
            <Text style={sharedStyles.subtitle}>
                Esta es la pantalla de perfil del usuario.
            </Text>

            <Text style={sharedStyles.subtitle}>
                Aquí podrías mostrar datos personales, avatar, etc.
            </Text>
        </ScreenWrapper>
    );
}