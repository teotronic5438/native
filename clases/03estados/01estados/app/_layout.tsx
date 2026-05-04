import { Stack } from "expo-router";

export default function RootLayout() {
  return <Stack 
  screenOptions={{
    headerShown: false,
  }}
  >
    <Stack.Screen name="index" />
    <Stack.Screen name="perfil" />
    <Stack.Screen 
      name="contacto" 
      options={{ 
        title: "Contacto",
        headerShown: true 
      }} 
    />

  </Stack>;
}

// 👉 Definís el layout raíz de la app
// Este archivo (_layout.js) es el que controla toda la navegación global.

// 💡 Todo lo que pongas acá afecta a TODAS las pantallas.


// 🔹 screenOptions: Son configuraciones globales para TODAS las pantallas.

// 🔹 headerShown: false - Oculta la barra superior (header).

// 🔹 <Stack.Screen name="index" /> - Define la pantalla principal

// 🔹 <Stack.Screen name="perfil" /> - Define la pantalla de perfil

// 🔹 <Stack.Screen name="contacto" /> - Define la pantalla de contacto