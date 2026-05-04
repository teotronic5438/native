import { Ionicons } from "@expo/vector-icons";
import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";
import ProfileScreen from "../screens/ProfileScreen";
import SettingsScreen from "../screens/SettingsScreen";
import HomeStack from "./HomeStack";

const tab = createBottomTabNavigator();

export default function TabNavigator() {
    return (
        <tab.Navigator
            initialRouteName="Home"
            screenOptions={{
                tabBarActiveTintColor: "#6200ee",
                tabBarInactiveTintColor: "#666",
                headerShown: false,                     //los headers se manejan desde el stack navigator
            }}
        >
            <tab.Screen
                name="Home"
                component={HomeStack}
                options={{
                    title: "Inicio",
                    tabBarLabel: "Inicio",
                    tabBarIcon: ({ color, size }) => (
                        // seguir en 01:59:43
                        <Ionicons name="home" size={size} color={color} />
                    ),
                }}
            />
            <tab.Screen
                name="Perfil"
                component={ProfileScreen}
                options={{
                    title: "Perfil",
                    tabBarLabel: "Perfil",
                    tabBarIcon: ({ color, size }) => (
                        <Ionicons name="person" size={size} color={color} />
                    ),
                }}
            />
            <tab.Screen
                name="Settings"
                component={SettingsScreen}
                options={{
                    title: "Ajustes",
                    tabBarLabel: "Ajustes",
                    tabBarIcon: ({ color, size }) => (
                        <Ionicons name="settings" size={size} color={color} />
                    ),
                }}
            />
        </tab.Navigator>
    );
}
