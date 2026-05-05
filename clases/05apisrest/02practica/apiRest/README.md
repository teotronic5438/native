# 📱 React Native - Clase 05

![React Native](https://img.shields.io/badge/React%20Native-Mobile%20Framework-blue)
![Expo](https://img.shields.io/badge/Expo-Toolchain-black)
![API](https://img.shields.io/badge/REST-API-orange)
![Status](https://img.shields.io/badge/Clase-05-green)

Este proyecto corresponde a la **Clase 05** del curso de React Native.

En esta etapa se trabajó el consumo de **APIs REST**, utilizando un backend simulado con **JSON Server** de forma local.

---

# 🌐 Contenido trabajado

- Consumo de APIs REST
- Uso de `fetch` / `async-await`
- Manejo de datos desde un backend
- Simulación de API con **JSON Server**
- Creación de un servidor local
- Manejo de estados (carga, datos)

---

# 🖼 Vista de la app

![preview](./assets/images/clase05_api.jpg)

<br/><br/>

Esta segunda vista corresponde a la clase 07 (theming)
![preview](./assets/images/clase06theming.jpg)

---

# 📋 Descripción breve

Se desarrolló una aplicación que consume datos desde una API REST local.

Para esto se utilizó **JSON Server**, creando un backend simulado que permite:

- Obtener datos (GET)
- Simular estructura de recursos
- Trabajar como si fuera una API real

La app realiza peticiones al servidor local y muestra la información en pantalla.

---

# ⚙️ Backend (JSON Server)

Se configuró un servidor local con JSON Server:

```bash
npx json-server --watch db.json --port 3000
```
