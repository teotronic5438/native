import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";
import DetailsScreen from "../screens/DetailsScreen";
import HomeStack from "./HomeStack";
import Ionicons from "@expo/vector-icons/Ionicons";

const Tab = createBottomTabNavigator();

export default function TabNavigator() {
    return (
        <Tab.Navigator
            initialRouteName="Home"
            screenOptions={{
                tabBarActiveTintColor: "#6200ee",
                tabBarInactiveTintColor: "gray",
                headerShown: false,
            }}
        >
            <Tab.Screen 
                name="HomeTab" 
                component={HomeStack} 
                options={{
                    tabBarLabel: "Home",
                    tabBarIcon: ({color, size}) => (
                        <Ionicons name="home" size={size} color={color} />
                    ),
                }}
            />
            <Tab.Screen name="Details" component={DetailsScreen} />
        </Tab.Navigator>
    );
}