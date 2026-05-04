import { StyleSheet } from "react-native";
import ScreenWraper from "../components/ScreenWraper";
import { sharedStyles } from "../styles/sharedStyle";
import { Card, Text, Button } from "react-native-paper";

export default function DetailsScreen({route, navigation}: any) {
    const {item} = route.params || {};
    return (
        <ScreenWraper title="Detalle del item">
            {item ? (
                <Card style={sharedStyles.card}>
                    <Card.Content>
                        <Text style={styles.itemTitle}>{item.title}</Text>
                        <Text variant="bodyMedium">{item.description}</Text>
                        <Text style={styles.itemId}>ID: {item.id}</Text>
                    </Card.Content>
                </Card>
            ) : (
                <Text>No se encontro el item</Text>
            )}
            <Button style={styles.button} onPress={() => navigation.goBack()}>
                Volver Atras
            </Button>
        </ScreenWraper>
    );
}

const styles = StyleSheet.create({
    itemTitle: {
        fontSize: 18,
        fontWeight: "bold",
    },
    itemDescription: {
        fontSize: 14,
        color: "gray",
    },
    itemId: {
        fontSize: 12,
        color: "gray",
    },
    button: {
        marginTop: 20,
    },
});
