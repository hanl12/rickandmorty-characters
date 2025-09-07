# Rick and Morty Characters Explorer

A modern web application that allows you to explore and manage your favorite Rick and Morty characters. Built with React, TypeScript, and Vite, it offers a smooth and responsive user experience.

![Rick and Morty Characters Explorer](./public/vite.svg)

## ✨ Features

- 🔍 Real-time character search
- 🏷️ Multiple criteria filtering
- ❤️ Favorite characters management
- 📱 Responsive design
- 🎨 Modern interface with Tailwind CSS
- 🚀 Optimized performance
- ⚡ Efficient data loading with GraphQL

## 🛠️ Tech Stack

- **React 19** - UI Framework
- **TypeScript** - Static typing
- **Vite** - Build tool and dev server
- **Apollo Client** - GraphQL client
- **React Router** - Routing
- **Tailwind CSS** - Styling
- **Vitest** - Testing
- **Testing Library** - Component testing

## 🚀 Quick Start

1. **Clone the repository**

```bash
git clone <repository-url>
cd rm-characters
```

2. **Install dependencies**

```bash
npm install
```

3. **Start development server**

```bash
npm run dev
```

4. **Open the application**
   Navigate to `http://localhost:5173`

## 📚 Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build
- `npm run test` - Run tests
- `npm run test:watch` - Run tests in watch mode
- `npm run lint` - Run linter

## 🏗️ Project Structure

```
src/
├── assets/         # Static assets
├── components/     # Reusable React components
│   ├── AppContainer/
│   ├── Sidebar/
│   └── ...
├── contexts/       # React contexts
├── graphql/        # GraphQL queries and config
├── hooks/          # Custom hooks
├── lib/           # Utilities and configurations
├── pages/         # Page components
└── types/         # TypeScript type definitions
```

## 🧪 Testing

The application uses Vitest and Testing Library for testing. Tests are located next to their components in `__tests__` directories.

```bash
# Run all tests
npm run test

# Run tests in watch mode
npm run test:watch
```

## 🔧 Configuration

- **Vite** - Configuration in `vite.config.ts`
- **TypeScript** - Settings in `tsconfig.json`
- **ESLint** - Rules defined in `eslint.config.js`
- **Tailwind** - Configuration in `tailwind.config.js`

## 📱 Responsive Design

The application is designed to work seamlessly across different screen sizes:

- Mobile: < 768px
- Tablet: 768px - 1024px
- Desktop: > 1024px

- Mobile: < 768px
- Tablet: 768px - 1024px
- Desktop: > 1024px
