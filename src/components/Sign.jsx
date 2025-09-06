import React from 'react'
import { useNavigate } from 'react-router-dom';
function Sign() {
  const navigate = useNavigate();
  return (
    <div>
        <h3>Esto es la segunda pagina</h3>
        <button onClick={() => navigate("/Navegador")}>Ir a Primera pagina</button>
    </div>

  )
}

export default Sign
