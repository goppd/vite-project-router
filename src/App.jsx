import './App.css'
import { Routes, Route, BrowserRouter } from 'react-router'
import Home from './pages/Home.jsx'
import UserProfile from './pages/UserProfile.jsx'
import Users from './pages/Users.jsx'
import Navbar from './components/Navbar.jsx'

function App() {
  return (
    <BrowserRouter>
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/users" element={<Users />} />
        <Route path="/users/:userId" element={<UserProfile />} />
      </Routes>
    </BrowserRouter>
  )
}

export default App
