import React, { useState } from 'react'

function Clicker() {
    // 1. Estado: almacena el número de clics
    const [likes, setLikes] = useState(0)
     // 2. Función que se ejecuta cuando se hace clic
    const handleClick = () => {
        setLikes(likes + 1); // aumenta en 1
    };
    // 3. JSX que se renderiza en pantalla
  return (



    /* el btn se activa por la funcion onCLick, y lo que ejecuta es el setlikes quien llama a la funcion para agregar un click mas */
    <div>
         {/* Muestra el valor actual de likes */}
        <p>{likes}</p>
        {/* El botón ejecuta handleClick cuando se hace clic */}
        <button onClick={handleClick}>Click Aqui</button>
    </div>
  )
}

export default Clicker
