import React, { useRef } from 'react';
import { createDato } from "../services/services.jsx";

function LeftSide() {

    try {
        
    
        const nombreRef = useRef();
        const edadRef = useRef();

        const handleSubmit = async (evento) => {
            evento.preventDefault();

            const dato = {
                nombre: nombreRef.current.value,
                edad: edadRef.current.value
            };
            console.log("si entra")
            const resultado = await createDato(dato);
            console.log("Datos enviados:", resultado);

            // Limpiar inputs
            nombreRef.current.value = "";
            edadRef.current.value = "";
        };

        return (
            <div id="leftSide">
                <form onSubmit={handleSubmit}>
                    <label>Nombre</label><br/>
                    <input type="text" ref={nombreRef} /><br/>

                    <label>Edad</label><br/>
                    <input type="text" ref={edadRef} /><br/>

                    <button type="submit">Enviar</button>
                </form>
            </div>
        );
    } catch (error) {
        
    }
}

export default LeftSide;