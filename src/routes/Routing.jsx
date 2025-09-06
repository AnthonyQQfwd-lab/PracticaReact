import React from 'react'
//Esto solo funciona si se instalo la dependencia npm install react-router-dom
import {BrowserRouter as Router, Routes, Route} from 'react-router-dom'
//se deben de importar todas las peginas para ser utilizadas
import Navegador from '../pages/Navegador';
import SegundaPagina from '../pages/SegundaPagina';
const Routing = () => {
  return (
    
    <Router>
        <Routes>
            {/*path es como saldra en la url */}
            <Route path="/" element={<Navegador />} />
            {/*si se desea agregar otra ruta solamente se ahce lo mismo pero con su respectivo path y elemento */}
            <Route path="/SegundaPagina" element={<SegundaPagina />} />
        </Routes>
    </Router>

  );
};

export default Routing
