import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import './App.css';
import Navbar from './components/Navbar';
import Home from './components/Home';
import WorkDetail from './components/WorkDetail';

function App() {
  return (
    <Router>
      <div className="app-container">
        {/* Navbar остается тут, чтобы быть на всех страницах */}
        <Navbar /> 
        
        <Routes>
          {/* Главная страница */}
          <Route path="/" element={<Home />} />
          
          {/* Страница отдельной работы */}
          <Route path="/work/:id" element={<WorkDetail />} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;