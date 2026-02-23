import React from "react";
import { Routes, Route, BrowserRouter } from 'react-router-dom';
import 'bootstrap/dist/css/bootstrap.min.css';
import './index.css';
//views
import Home from './views/Home';
//components
import Footer from "./components/Footer";
import Navbar from "./components/Navbar";


function App() {
  return (
    <BrowserRouter>
      <div className="App">
        <Navbar />
        
        <main> 
          <Routes>
            <Route path="/" element={<Home />} />
          </Routes>
        </main>
        
        <Footer />
      </div>
    </BrowserRouter>
  );
}

export default App;
