import { Button, Card, Text } from "react-native-paper";
import ScreenWrapper from "../components/ScreenWrapper";
import { sharedStyles } from "../styles/sharedStyles";

export default function DetailsScreen({ route, navigation }: any) {
    // Obtenemos los parametros de la ruta
    const { item } = route.params || {};

    return (
        <ScreenWrapper title="Detalle del item">
            {
                item ? (
                    <Card style={sharedStyles.card}>
                        <Card.Content>
                            <Text variant="titleMedium" style={sharedStyles.itemTitle}>{item.title}</Text>
                            <Text variant="bodyMedium" style={sharedStyles.itemDescription}>{item.description}</Text>
                            <Text variant="bodyMedium" style={sharedStyles.itemID}>ID: {item.id}</Text>
                        </Card.Content>
                    </Card>
                ) : (
                    <Text>No se encontro el item</Text>
                )
            }

            <Button
                style={sharedStyles.fab}
                mode="contained-tonal"
                onPress={() => navigation.goBack()}
            >
                Volver
            </Button>

        </ScreenWrapper>
    );
}