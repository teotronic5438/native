import { useState } from "react";
import { FlatList, StyleSheet} from "react-native";
import ScreenWraper from "../components/ScreenWraper";
import { Card, FAB, Text } from "react-native-paper";
import { sharedStyles } from "../styles/sharedStyle";

// Se recomienda para los parametros siempre crear interfaces
interface Item{
    id: number;
    title: string;
    description: string;
}

export default function HomeScreen({navigation}: any) {
    // El item va a ser un elemento que se va a mutiplicar y va a contener texto
    // Nos va a permitir navegar a los detalles del item
    // Esto podria representar productos, posteos o cualquier cosa que puedas navegar internamente
    const [items] = useState<Item[]>([
        {
            id: 1,
            title: "Item 1",
            description: "Description 1",
        },
        {
            id: 2,
            title: "Item 2",
            description: "Description 2",
        },
        {
            id: 3,
            title: "Item 3",
            description: "Description 3",
        },
    ]);

    const renderItem = ({item}: {item: Item}) => (
        <Card style={sharedStyles.card} onPress={() => navigation.navigate("Details", {item})}>
            <Card.Content>
                <Text style={styles.itemTitle}>{item.title}</Text>
                <Text variant="bodyMedium">{item.description}</Text>
            </Card.Content>
        </Card>
    );

    return (
        <ScreenWraper title="Lista de items">
            <FlatList
                data={items}
                keyExtractor={(item) => item.id.toString()}
                showsVerticalScrollIndicator={false}
                renderItem={renderItem}
                
            />
            <FAB
                icon="plus"
                style={sharedStyles.fab}
                // onPress={() => navigation.navigate("Details", {item}))
                onPress={() => console.log("Nuevo Item")}
            />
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
});