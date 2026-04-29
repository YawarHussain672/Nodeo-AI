import { Routes, Route } from 'react-router-dom'
import LandingPage from './pages/LandingPage'
import AgentChat from './pages/AgentChat'

function App() {
  return (
    <Routes>
      <Route path="/" element={<LandingPage />} />
      <Route path="/app/*" element={<AgentChat />} />
    </Routes>
  )
}

export default App
