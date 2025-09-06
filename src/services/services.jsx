/* CRUD - Datos */

//(GET)
async function getDato() {
    try {
        const peticion = await fetch('http://localhost:3001/usuarios', {
            method: 'GET',
            headers: {
                'Content-Type': 'application/json'
            }
        });

        if (!peticion.ok) {
            throw new Error("Error al obtener los usuarios");
        }

        const Datos = await peticion.json();
        return Datos;

    } catch (error) {
        console.error("Hay problemas para obtener", error);
        throw error;
    }
}

//(POST)
async function createDato(nuevaDato) {
    try {
        const peticion = await fetch('http://localhost:3001/usuarios', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify(nuevaDato)
        });

        if (!peticion.ok) {
            throw new Error("Error al crear la Dato");
        }

        const DatoCreada = await peticion.json();
        return DatoCreada;

    } catch (error) {
        console.error("Error al crear", error);
        throw error;
    }
}

//(PUT || PATCH)
async function updateDato(id, datosActualizados) {
    try {
        const peticion = await fetch(`http://localhost:3001/usuarios/${id}`, {
            method: 'PUT', // usar PATCH si solo se quiere modificar un atributo
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify(datosActualizados)
        });

        if (!peticion.ok) {
            throw new Error("Error al actualizar la Dato");
        }

        const DatoActualizada = await peticion.json();
        return DatoActualizada;

    } catch (error) {
        console.error("Problema existente", error);
        throw error;
    }
}

//(DELETE)
async function deleteDato(id) {
    try {
        const peticion = await fetch(`http://localhost:3001/usuarios/${id}`, {
            method: 'DELETE'
        });

        if (!peticion.ok) {
            throw new Error("Error al eliminar la Dato");
        }

        return { mensaje: "Dato eliminada correctamente" };

    } catch (error) {
        console.error("Problema existente", error);
        throw error;
    }
}

export { getDato, createDato, updateDato, deleteDato};