# Curso React Native - Navegación con Tabs + Stack

El objetivo es construir una aplicación móvil con React Native que tenga navegación con Tabs + Stack y UI profesional con Material Design.

## 🧠 🎯 OBJETIVO DE ESTE PASO

Vamos a preparar el proyecto para tener:

- Navegación con Tabs + Stack
- UI profesional con Material Design
- Manejo correcto de pantalla (Safe Area + StatusBar)

---

## 🧭 1. NAVEGACIÓN (CORE)

### ✅ @react-navigation/native

👉 Es el motor principal de navegación
. Maneja rutas
. Maneja historial
. Conecta todo

### ✅ @react-navigation/native-stack

👉 Navegación tipo Stack (pantallas apiladas)

Ejemplo real:

- Login → Home
- Home → Settings
- Home → ProductDetail

### ✅ @react-navigation/bottom-tabs

👉 Barra inferior (Tabs)

Ejemplo:
Inicio | Perfil | Ajustes

---

## ⚙️ 2. DEPENDENCIAS INTERNAS (OBLIGATORIAS)

Estas hacen que todo funcione bien internamente 👇

### ✅ react-native-screens

👉 Optimiza cómo se renderizan pantallas
✔ Mejora rendimiento
✔ Reduce consumo de memoria

### ✅ react-native-gesture-handler

👉 Maneja gestos del usuario

✔ Tap
✔ Swipe
✔ Interacciones fluidas

📌 SIN esto → navegación rota o bugueada

### ✅ react-native-safe-area-context

👉 Maneja áreas seguras del dispositivo

✔ Evita notch
✔ Evita cámara
✔ Evita barra superior

### ✅ react-native-reanimated

👉 Animaciones avanzadas

✔ Transiciones suaves
✔ Base de navegación moderna

---

## 🎨 3. UI – MATERIAL DESIGN

### ✅ react-native-paper

👉 Librería UI basada en Material Design 3

Te da:

- Text
- Button
- Card
- TextInput

✔ Diseño profesional
✔ Consistente
✔ Ahorra tiempo

### ✅ @expo/vector-icons

👉 Íconos para:

Tabs
Botones
UI

✔ Integración directa con Paper

---

## 📱 4. SISTEMA

### ✅ expo-status-bar

👉 Control de la barra superior del celular

✔ Texto claro/oscuro
✔ Integración con tema

---

## 🚀 5. COMANDO FINAL

Copia y pega esto en tu terminal para instalar dependencias:

```bash
npx expo install @react-navigation/native @react-navigation/native-stack @react-navigation/bottom-tabs react-native-screens react-native-gesture-handler react-native-safe-area-context react-native-reanimated react-native-paper @expo/vector-icons expo-status-bar
```
