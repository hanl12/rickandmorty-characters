# Rick and Morty Characters Explorer

Una aplicación web moderna que permite explorar y gestionar tus personajes favoritos de Rick and Morty. Construida con React, TypeScript y Vite, ofrece una experiencia de usuario fluida y responsive.

![Rick and Morty Characters Explorer](./public/vite.svg)

## ✨ Características

- 🔍 Búsqueda de personajes en tiempo real
- 🏷️ Filtrado por múltiples criterios
- ❤️ Gestión de personajes favoritos
- 📱 Diseño responsive
- 🎨 Interfaz moderna con Tailwind CSS
- 🚀 Rendimiento optimizado
- ⚡ Carga de datos eficiente con GraphQL

## 🛠️ Tecnologías

- **React 19** - Framework de UI
- **TypeScript** - Tipado estático
- **Vite** - Build tool y dev server
- **Apollo Client** - Cliente GraphQL
- **React Router** - Enrutamiento
- **Tailwind CSS** - Estilos
- **Vitest** - Testing
- **Testing Library** - Pruebas de componentes

## 🚀 Inicio Rápido

1. **Clona el repositorio**

```bash
git clone <url-del-repositorio>
cd rm-characters
```

2. **Instala las dependencias**

```bash
npm install
```

3. **Inicia el servidor de desarrollo**

```bash
npm run dev
```

4. **Abre la aplicación**
   Navega a `http://localhost:5173`

## 📚 Scripts Disponibles

- `npm run dev` - Inicia el servidor de desarrollo
- `npm run build` - Construye la aplicación para producción
- `npm run preview` - Previsualiza la build de producción
- `npm run test` - Ejecuta los tests
- `npm run test:watch` - Ejecuta los tests en modo watch
- `npm run lint` - Ejecuta el linter

## 🏗️ Estructura del Proyecto

```
src/
├── assets/         # Recursos estáticos
├── components/     # Componentes React reutilizables
│   ├── AppContainer/
│   ├── Sidebar/
│   └── ...
├── contexts/       # Contextos de React
├── graphql/        # Queries y configuración de GraphQL
├── hooks/          # Hooks personalizados
├── lib/           # Utilidades y configuraciones
├── pages/         # Componentes de página
└── types/         # Definiciones de tipos TypeScript
```

## 🧪 Testing

La aplicación utiliza Vitest y Testing Library para las pruebas. Los tests están ubicados junto a los componentes que prueban en directorios `__tests__`.

```bash
# Ejecutar todos los tests
npm run test

# Ejecutar tests en modo watch
npm run test:watch
```

## 🔧 Configuración

- **Vite** - La configuración se encuentra en `vite.config.ts`
- **TypeScript** - Configurado en `tsconfig.json`
- **ESLint** - Reglas definidas en `eslint.config.js`
- **Tailwind** - Configuración en `tailwind.config.js`

## 📱 Responsive Design

La aplicación está diseñada para funcionar en diferentes tamaños de pantalla:

- Mobile: < 768px
- Tablet: 768px - 1024px
- Desktop: > 1024px
