import { Text } from "react-native-paper";
import ScreenWrapper from "../components/ScreenWrapper";
import { sharedStyles } from "../styles/sharedStyles";

export default function SettingsScreen() {
    return (
        <ScreenWrapper title="Configuración">
            <Text style={sharedStyles.subtitle}>
                Aquí puedes configurar la aplicación.
            </Text>

            <Text style={sharedStyles.subtitle}>
                Opciones como tema oscuro, notificaciones, etc.
            </Text>
        </ScreenWrapper>
    );
}