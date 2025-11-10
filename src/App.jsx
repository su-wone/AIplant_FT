import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import PlantRegister from './components/PlantRegister';
import MyFarm from './components/MyFarm';

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/register" element={<PlantRegister />} />
        <Route path="/farm" element={<MyFarm />} />
        <Route path="/" element={<Navigate to="/register" replace />} />
      </Routes>
    </Router>
  )
}

export default App
