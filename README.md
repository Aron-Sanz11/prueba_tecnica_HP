# React + Vite

This template provides a minimal setup to get React working in Vite with HMR and some ESLint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Oxc](https://oxc.rs)
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/)

## React Compiler

The React Compiler is not enabled on this template because of its impact on dev & build performances. To add it, see [this documentation](https://react.dev/learn/react-compiler/installation).

## Expanding the ESLint configuration

If you are developing a production application, we recommend using TypeScript with type-aware lint rules enabled. Check out the [TS template](https://github.com/vitejs/vite/tree/main/packages/create-vite/template-react-ts) for information on how to integrate TypeScript and [`typescript-eslint`](https://typescript-eslint.io) in your project.


# Gestión de Productos

Aplicación web desarrollada con React, Vite y Material UI para gestionar productos.  
Permite registrar, editar, eliminar, filtrar y visualizar productos según su fecha de vencimiento.

## Descripción

Esta aplicación permite administrar una lista de productos con los siguientes datos:

- Nombre
- Descripción
- Fecha de vencimiento
- Precio

Además, identifica automáticamente si un producto está:

- Vigente
- Próximo a vencer
- Vencido

Los productos próximos a vencer y vencidos se muestran visualmente con colores, chips e indicadores dentro del listado.

## Funcionalidades principales

- Listado de productos registrados.
- Creación de nuevos productos mediante formulario.
- Edición de productos existentes.
- Eliminación de productos.
- Filtro por nombre.
- Filtro por estado del producto.
- Contador de productos vigentes, próximos a vencer y vencidos.
- Persistencia de datos usando localStorage.
- Validaciones básicas de campos obligatorios.
- Interfaz construida con Material UI.

## Tecnologías utilizadas

- React
- Vite
- Material UI
- MUI Icons
- MUI Lab
- Emotion
- Fontsource Roboto
- JavaScript
- localStorage

## Instalación y ejecución local

Para ejecutar este proyecto en una máquina local, sigue estos pasos.

### 1. Clonar el repositorio

```bash
git clone https://github.com/Aron-Sanz11/prueba_tecnica_HP.git

### 2. Entrar a la carpeta del proyecto

cd prueba_tecnica_HP

### 3. Instalar dependencias

npm install

### 4. Ejecutar el servidor de desarrollo

npm run dev

```
### Después de ejecutar el comando, Vite mostrará una URL local parecida a esta:

```bash
http://localhost:5173