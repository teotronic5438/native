import React from "react";
import { ScrollView, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { sharedStyles } from "../styles/sharedStyle";
import { Text } from "react-native-paper"

interface ScreenWraperProps {
    children: React.ReactNode;
    title?: string;
    withScroll?: boolean;
}

/* Finalidad del ScreenWraper: 
    1. Unifica la estructura de todas las pantallas
    2. Manejar el safe area view con los bordes correctos
    3. Centralizar el padding y el fondo
    4. opcionalmente renderiza un titulo standar
*/

const ScreenWraper = ({ children, title, withScroll = false }: ScreenWraperProps) => {
    const Container = withScroll ? ScrollView : View;

    return (
        // el botom es vital para iphones con notch
        <SafeAreaView style={sharedStyles.screen}
            edges={['bottom', 'left', 'right']}
        >
            <Container style={sharedStyles.content}>
                {title && <Text style={sharedStyles.title}>{title}</Text>}

                {children} {/*el children es todo lo que se envuelve por el screenWraper*/}
                
            </Container>
        </SafeAreaView>
    );
};

export default ScreenWraper;