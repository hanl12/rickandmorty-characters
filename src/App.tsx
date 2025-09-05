import { BrowserRouter, Route, Routes, Navigate } from 'react-router-dom'
import { AppContainer } from './components'
import { Character, Home, NotFound } from './pages'

function App() {
  return (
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
  )
}

export default App
