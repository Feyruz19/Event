import React from 'react'
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import Register from './Pages/Register'
import LoginPage from './Pages/Login'

const App = () => {
  console.log("App loaded");
  return (
    <Router>
      <Routes>
        <Route path='/login' element={<LoginPage />} />
        <Route path='/register' element={<Register />} />
      </Routes>
    </Router>
  )
}

export default App
