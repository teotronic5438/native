// Si vamos a reutilizar bastante lo mismo en todas las pantallas
// (fondo, padding, etc), es buena idea crear un componente "wrapper" o "envoltorio".
// Esto mantiene el código limpio y consistente. Usaremos para el safe area view
import { ScrollView, View } from "react-native";
import { Text } from "react-native-paper";
import { SafeAreaView } from "react-native-safe-area-context";
import { sharedStyles } from "../styles/sharedStyles";

interface ScreenWrapperProps {
    children: React.ReactNode;
    title?: string;
    withScroll?: boolean;
}

// Finalidad del screen wrapper -> unifica la estructura de todas las pantallas
// y evita repetir código. Por ejemplo, el safe area view, el padding, el título, etc.
// - Maneja el safeAreaView con los bordes correctos para iOS y Android
// - Centraliza el padding y el fondo
// - Opcionalmente renderiza un titulo standar

export default function ScreenWrapper({ children, title, withScroll = false }: ScreenWrapperProps) {
    const Container = withScroll ? ScrollView : View;

    return (
        <SafeAreaView style={sharedStyles.screen}
            edges={['bottom', 'left', 'right']}>
            <Container style={sharedStyles.content}>

                {/* Si se pasa un titulo, se renderiza */}
                {title && (
                    <Text style={sharedStyles.title}>
                        {title}
                    </Text>
                )}

                {/* El children es todo lo que se pasa dentro del wrapper */}
                {children}

            </Container>
        </SafeAreaView>
    );
}

// Ahora podemos usar este componente en todas las pantallas, por ejemplo en HomeScreen
// y nos ahorramos repetir código.
// Por ejemplo, en HomeScreen, en lugar de usar View, usamos ScreenWrapper
// y le pasamos el titulo y los children.
// Y si queremos que la pantalla sea scrollable, le pasamos withScroll={true}.
