# 📦 Servidor local de API REST con JSON Server

Este proyecto utiliza **JSON Server** para simular una API REST completa de forma rápida y sencilla.
Está pensado para desarrollo frontend con React Native, pruebas y enseñanza.

---

## 🚀 Instalación

```bash
npm install
```

---

## ▶️ Ejecutar servidor

### 🌐 Modo red (recomendado para React Native)

```bash
npm run start
```

Esto levanta el servidor en:

```
http://0.0.0.0:3000
```

👉 Accesible desde tu celular usando tu IP local:

```
http://192.168.X.X:3000
```

---

### 💻 Modo local (solo PC)

```bash
npm run dev
```

```
http://127.0.0.1:3000
```

---

## 📡 Endpoints disponibles

### 🧑 Usuarios

```
GET    /users
GET    /users/1
POST   /users
PUT    /users/1
DELETE /users/1
```

---

### 🛍 Productos

```
GET    /products
GET    /products/1
POST   /products
PUT    /products/1
DELETE /products/1
```

---

## 🧪 Endpoints de prueba útiles

### 🔍 Filtrar por categoría

```
GET /products?category=tecnologia
```

---

### 🔎 Buscar (full text)

```
GET /products?q=teclado
```

---

### 📊 Ordenar resultados

```
GET /products?_sort=price&_order=asc
GET /products?_sort=price&_order=desc
```

---

### 📄 Paginación

```
GET /products?_page=1&_limit=10
```

---

### 🎯 Filtrar múltiples campos

```
GET /products?category=ropa&price=50
```

---

## ⚙️ Funcionalidades de JSON Server

JSON Server permite simular muchas funcionalidades de un backend real:

---

### 🔍 Filtrado

Podés filtrar por cualquier campo:

```
/products?category=hogar
```

---

### 🔎 Búsqueda global

Busca en todos los campos:

```
/products?q=mouse
```

---

### 📊 Ordenamiento

Ordenar por cualquier campo:

```
/products?_sort=price&_order=asc
```

---

### 📄 Paginación

Limitar resultados:

```
/products?_page=1&_limit=5
```

---

### 🔗 Relaciones simples

Si tenés datos relacionados:

```
/orders?_expand=user
```

---

### 🧪 CRUD completo

Podés simular operaciones reales:

- Crear → POST
- Leer → GET
- Actualizar → PUT / PATCH
- Eliminar → DELETE

---

## 📱 Uso con React Native

⚠️ IMPORTANTE:

No usar `localhost` en dispositivos móviles.

Usar la IP local:

```
http://192.168.X.X:3000
```

Ejemplo:

```js
fetch("http://192.168.X.X:3000/products");
```

---

## 🧠 Objetivo

Este servidor permite:

- Desarrollar frontend sin backend real
- Probar navegación con datos reales
- Simular APIs REST completas
- Enseñar consumo de APIs

---

## 📌 Notas

- Los datos se guardan en `db.json`
- Cada cambio se persiste automáticamente
- Ideal para desarrollo local y testing

```

```
