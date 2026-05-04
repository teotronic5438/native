import { createNativeStackNavigator } from "@react-navigation/native-stack";
import DetailsScreen from "../screens/DetailsScreen";
import HomeScreen from "../screens/HomeScreen";

const stack = createNativeStackNavigator();

export default function HomeStack() {
    return (
        <stack.Navigator
            initialRouteName="Home"
            screenOptions={{
                headerShown: false,     // Esto hace que no se muestre el header de la pantalla
                contentStyle: {
                    backgroundColor: "#f5f5f5",
                },
            }}
        >
            <stack.Screen name="Home" component={HomeScreen} options={{ title: "Home" }} />
            <stack.Screen name="Details" component={DetailsScreen} options={{ title: "Detalles" }} />
        </stack.Navigator>
    );
}
