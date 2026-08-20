# E-commerce Prueba 🛒

Un e-commerce sencillo y funcional desarrollado con React, Bootstrap y JavaScript.

## 🚀 Características

- ✅ Catálogo de productos con imágenes y precios
- ✅ Filtrado por categorías
- ✅ Carrito de compras funcional
- ✅ Agregar y eliminar productos del carrito
- ✅ Modificar cantidades de productos
- ✅ Resumen del pedido
- ✅ Proceso de checkout simulado
- ✅ Confirmación de compra
- ✅ Persistencia del carrito con localStorage

## 🛠️ Tecnologías utilizadas

- **React 18** - Biblioteca de JavaScript para interfaces de usuario
- **Vite** - Herramienta de desarrollo rápida y moderna
- **Bootstrap 5.3** - Framework CSS para diseño responsivo
- **React Router** - Navegación entre páginas
- **FakeStore API** - API pública para productos de prueba
- **LocalStorage** - Persistencia del carrito de compras

## 📦 APIs utilizadas

Este proyecto utiliza **FakeStore API** (https://fakestoreapi.com/), una API REST gratuita que proporciona:

- **Productos**: `https://fakestoreapi.com/products` - Lista de productos con imágenes, precios, categorías y calificaciones
- **Categorías**: `https://fakestoreapi.com/products/categories` - Lista de categorías disponibles

Esta API no requiere autenticación y es perfecta para proyectos de prueba.

## 🚀 Cómo levantar el proyecto

### Prerrequisitos

- Node.js (versión 14 o superior)
- npm o yarn

### Instalación

1. Abre una terminal en la carpeta del proyecto

2. Instala las dependencias:
```bash
npm install
```

3. Inicia el servidor de desarrollo:
```bash
npm run dev
```

4. Abre tu navegador en la URL que aparece en la terminal (generalmente http://localhost:5173)

### Comandos disponibles

- `npm run dev` - Inicia el servidor de desarrollo
- `npm run build` - Crea la versión de producción
- `npm run preview` - Previsualiza la versión de producción

## 📱 Cómo funciona

### Página de Inicio
- Muestra todos los productos obtenidos de FakeStore API
- Permite filtrar productos por categoría
- Cada producto tiene un botón para agregar al carrito
- Muestra precio y calificación de cada producto

### Carrito de Compras
- Lista todos los productos agregados
- Permite modificar la cantidad de cada producto
- Opción para eliminar productos
- Muestra el subtotal y total
- El carrito se guarda automáticamente en localStorage

### Proceso de Checkout
- Formulario para información de contacto
- Formulario para dirección de envío
- Simulación de información de pago
- Resumen del pedido
- Toda la información es simulada (no se procesan pagos reales)

### Confirmación
- Página de éxito con número de orden generado
- Confirmación de que la compra fue procesada

## 💾 Base de datos

**No se requiere base de datos** para este proyecto porque:

- Los productos se obtienen de FakeStore API (externa)
- El carrito se guarda en localStorage del navegador
- Es una simulación, no procesa pagos reales

Si en el futuro quisieras agregar una base de datos para guardar pedidos o usuarios, podrías usar:
- **SQLite** - Base de datos relacional ligera
- **PostgreSQL** - Para hosting en servicios como Railway, Render o Supabase
- **MySQL** - Compatible con muchos hostings gratuitos

## 🌐 Despliegue

Para desplegar este proyecto en un hosting gratuito:

### Opción 1: Vercel (Recomendado)
1. Sube el proyecto a GitHub
2. Ve a https://vercel.com
3. Importa tu repositorio
4. Vercel detectará Vite automáticamente y lo desplegará

### Opción 2: Netlify
1. Ejecuta `npm run build`
2. Ve a https://netlify.com
3. Arrastra la carpeta `dist` a Netlify Drop

### Opción 3: GitHub Pages
1. Instala: `npm install --save-dev gh-pages`
2. Agrega en package.json: `"homepage": "https://tuusuario.github.io/ecommerce-prueba"`
3. Agrega scripts: `"predeploy": "npm run build"` y `"deploy": "gh-pages -d dist"`
4. Ejecuta: `npm run deploy`

## 📝 Notas

- Este es un proyecto de demostración sin funcionalidad de pago real
- No se procesan transacciones reales
- Los datos de tarjeta en el checkout son solo simulación
- Perfecto para aprender React y pruebas de concepto

## 👨‍💻 Desarrollo

El proyecto está estructurado de la siguiente manera:

```
src/
├── components/       # Componentes reutilizables
│   ├── Navbar.jsx
│   └── ProductCard.jsx
├── context/          # Context API para estado global
│   └── CartContext.jsx
├── pages/            # Páginas de la aplicación
│   ├── Home.jsx
│   ├── Cart.jsx
│   ├── Checkout.jsx
│   └── Success.jsx
├── App.jsx           # Componente principal
├── main.jsx          # Punto de entrada
└── index.css         # Estilos globales
```

¡Disfruta desarrollando! 🎉
