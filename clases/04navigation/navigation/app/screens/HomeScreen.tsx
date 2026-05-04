import { useState } from "react";
import { FlatList } from "react-native";
import { Card, FAB, Text } from "react-native-paper";
import ScreenWrapper from "../components/ScreenWrapper";
import { sharedStyles } from "../styles/sharedStyles";

//Para los parametros usamos interfaces
// Esta interface define la estructura de cada item de la lista
interface Item {
    id: number;
    title: string;
    description: string;
}

export default function HomeScreen({ navigation }: any) {
    // El itema va a ser un elemento que se ca a multiplicar y va a contener texto
    // Nos va a permitir navegar a los detalles del item
    // Esto podria representar productos, posteos o cualquier cosa a la cual navegar
    // Si fuera una pagina de peliculas, el item seria una pelicula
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

    const renderItem = ({ item }: { item: Item }) => (
        // Entonces usamos la card para mostrar el item
        // Y usamos el onPress para navegar a los detalles del item
        // Pasamos como parametro el item completo
        <Card
            style={sharedStyles.card}
            onPress={() => navigation.navigate("Details", { item })}>

            <Card.Content>
                <Text variant="titleMedium" style={sharedStyles.itemTitle}>{item.title}</Text>
                <Text variant="bodyMedium" style={sharedStyles.itemDescription}>{item.description}</Text>
            </Card.Content>

        </Card>
        // variant es una propiedad de Paper que permite definir el estilo de texto
        // que se adapta al tema de la aplicacion
        // titleMedium es un estilo de texto que se adapta al tema de la aplicacion
        // bodyMedium es un estilo de texto que se adapta al tema de la aplicacion
    );

    return (
        <ScreenWrapper title="Lista de items">
            <FlatList
                data={items}
                renderItem={renderItem}
                keyExtractor={(item) => item.id.toString()}
                showsVerticalScrollIndicator={false}
            />
            <FAB
                style={sharedStyles.fab}
                icon="plus"
                onPress={() => navigation.navigate("Details", { item: { id: 4, title: "Item 4", description: "Description 4" } })}
            />
        </ScreenWrapper>
    );
}

// Al envolver la pantalla en ScreenWrapper, nos ahorramos repetir código.
// Por ejemplo, en HomeScreen, en lugar de usar View, usamos ScreenWrapper
// y le pasamos el titulo y los children.
// Y si queremos que la pantalla sea scrollable, le pasamos withScroll={true}.
// Por ejemplo:
// <ScreenWrapper title="Titulo" withScroll={true}>
//     <Text>Contenido</Text>
// </ScreenWrapper>
// Y si queremos que la pantalla sea con titulo y scrollable, le pasamos title="Titulo" y withScroll={true} como props