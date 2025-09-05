import { ApolloProvider } from '@apollo/client/react'
import { BrowserRouter, Route, Routes, Navigate } from 'react-router-dom'
import { client } from './lib/apollo'
import { AppContainer } from './components'
import { AppProvider } from './contexts/AppContext'
import { Character, Home, NotFound } from './pages'

function App() {
  return (
    <ApolloProvider client={client}>
      <AppProvider>
        <BrowserRouter>
          <AppContainer>
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/character/:id" element={<Character />} />
              <Route path="/not-found" element={<NotFound />} />
              <Route path="*" element={<Navigate to="/not-found" replace />} />
            </Routes>
          </AppContainer>
        </BrowserRouter>
      </AppProvider>
    </ApolloProvider>
  )
}

export default App
