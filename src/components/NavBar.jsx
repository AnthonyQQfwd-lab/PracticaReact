
import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom';
function NavBar() {
    const navigate = useNavigate();
    const [nombre, setNombre] = useState("")

    const numero = 8
    
    
    
  return (


    <nav>
      

        <h1>Hola</h1>
        <p>parrafo</p>
        
        <p>{numero}</p>
        {/*
        //value= es el que recibe le valor dle input
        //onChange es un evento de React que se dispara cada vez que el usuario escribe o modifica el valor del input.
        //Aquí usas una función flecha que recibe el parámetro
        //Dentro del evento, nombre.target representa el elemento HTML que disparó el evento.
        */}
        
        <input type="text"   placeholder='nombre' value={nombre} onChange={(nombre) => setNombre(nombre.target.value)}  />
        <p>{nombre}</p>

        <button onClick={() => navigate("/SegundaPagina")}>Ir a segunda pagina</button>

    </nav>
  )
}

export default NavBar
