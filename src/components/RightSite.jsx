import React, { useEffect, useState } from 'react'
import { getDato } from "../services/services.jsx";
import Sign from './Sign'
function RightSite() {
    
    const [usuarios, setUsuarios] = useState([]);

    const usuariosRecibidos = getDato();
    useEffect(() => {

            const fetchUsuarios = async () => {

                const data = await getDato(); // espera a que la promesa se resuelva
                setUsuarios(data);
            }
            
            fetchUsuarios();

        },[])


  return (
    <div id="rightSide">
        
        <ul>
            {usuarios.map((usuario) => (
                <li key={usuario.id}>
                    {usuario.nombre} - {usuario.edad}
                </li>
            ))}
        </ul>


        <Sign />
    </div>
  )
}

export default RightSite
