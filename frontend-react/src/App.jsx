
import { useState, useEffect } from 'react'
import './App.css'

function App() {
  const [huespedes, setHuespedes] = useState([])
  // Consultar los huéspedes registrados en el backend
useEffect(() => {
  fetch('http://localhost:8080/api/huespedes')
    .then((respuesta) => respuesta.json())
    .then((datos) => {
      setHuespedes(datos)
    })
    .catch((error) => {
      console.error('Error al consultar los huéspedes:', error)
    })
}, [])
  // Estado para identificar el huésped que se está editando
const [idEditar, setIdEditar] = useState(null)
  // Estados para almacenar los datos del formulario
const [nombre, setNombre] = useState('')
const [apellido, setApellido] = useState('')
const [documento, setDocumento] = useState('')
const [telefono, setTelefono] = useState('')
const [correo, setCorreo] = useState('')

// Función para registrar un huésped
const registrarHuesped = async (e) => {
  e.preventDefault()

    // Verificar si el documento ya está registrado
const documentoExiste = huespedes.some(
  (huesped) =>
    huesped.documento === documento &&
    huesped.id_Huesped !== idEditar
)

  if (documentoExiste) {
    alert('Este documento ya se encuentra registrado.')
    return
  }

  const nuevoHuesped = {
    nombre,
    apellido,
    documento,
    telefono,
    correo
  }



 // Si estamos editando un huésped, actualizar sus datos en MySQL
if (idEditar !== null) {

  const respuesta = await fetch(`http://localhost:8080/api/huespedes/${idEditar}`, {
    method: 'PUT',
    headers: {
      'Content-Type': 'application/json'
    },
    body: JSON.stringify(nuevoHuesped)
  })

  if (!respuesta.ok) {
    alert('Error al actualizar el huésped.')
    return
  }

  // Consultar nuevamente los huéspedes registrados
  const datosActualizados = await fetch('http://localhost:8080/api/huespedes')
  const listaHuespedes = await datosActualizados.json()

  setHuespedes(listaHuespedes)
  setIdEditar(null)

  alert('Huésped actualizado correctamente.')

} else {
  // Si no estamos editando, registrar un huésped nuevo

  const respuesta = await fetch('http://localhost:8080/api/huespedes', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json'
    },
    body: JSON.stringify(nuevoHuesped)
  })

  if (!respuesta.ok) {
    alert('Error al registrar el huésped.')
    return
  }

  // Consultar nuevamente los huéspedes registrados
  const datosActualizados = await fetch('http://localhost:8080/api/huespedes')
  const listaHuespedes = await datosActualizados.json()

  setHuespedes(listaHuespedes)

  alert('Huésped registrado correctamente.')
}

  // Limpiar los campos después del registro
  setNombre('')
  setApellido('')
  setDocumento('')
  setTelefono('')
  setCorreo('')
}
// Función para cargar los datos del huésped que se desea editar
const editarHuesped = (huesped) => {
  setNombre(huesped.nombre)
  setApellido(huesped.apellido)
  setDocumento(huesped.documento)
  setTelefono(huesped.telefono)
  setCorreo(huesped.correo)

  setIdEditar(huesped.id_Huesped)
}
// Función para cancelar la edición
const cancelarEdicion = () => {
  setNombre('')
  setApellido('')
  setDocumento('')
  setTelefono('')
  setCorreo('')
  setIdEditar(null)
}
// Función para eliminar un huésped desde MySQL
const eliminarHuesped = async (id) => {

  const confirmar = window.confirm(
    '¿Está seguro de que desea eliminar este huésped?'
  )

  if (confirmar) {

    try {
      const respuesta = await fetch(
        `http://localhost:8080/api/huespedes/${id}`,
        {
          method: 'DELETE'
        }
      )

      if (!respuesta.ok) {
        alert('Error al eliminar el huésped.')
        return
      }

      // Consultar nuevamente los huéspedes registrados
      const datosActualizados = await fetch(
        'http://localhost:8080/api/huespedes'
      )

      const listaHuespedes = await datosActualizados.json()

      setHuespedes(listaHuespedes)

      // Si se elimina el huésped que se está editando,
      // limpiar el formulario
      if (id === idEditar) {
        cancelarEdicion()
      }

      alert('Huésped eliminado correctamente.')

    } catch (error) {
      console.error('Error al eliminar el huésped:', error)
      alert('No fue posible conectar con el servidor.')
    }
  }
}
  return (
    <main className="contenedor-principal">

      {/* Encabezado del módulo */}
      <header className="encabezado">
        <h1>Hotel Vesta</h1>
        <p>Sistema de gestión hotelera</p>
      </header>

      {/* Título del módulo */}
      <section className="tarjeta">
        <h2>Gestión de huéspedes</h2>
        <p>Registra y administra la información de los huéspedes del hotel.</p>
      </section>

      {/* Formulario de registro */}
      <section className="tarjeta">
        <h2>
       {idEditar !== null ? 'Editar huésped' : 'Registrar huésped'}
       </h2>
        <form className="formulario" onSubmit={registrarHuesped}>

          <div className="campo">
            <label htmlFor="nombre">Nombre</label>
          <input
            type="text"
           id="nombre"
           pattern="[A-Za-zÁÉÍÓÚáéíóúÑñÜü ]+"
           title="Ingrese solamente letras en el nombre"
           placeholder="Ingrese el nombre"
           value={nombre}
           onChange={(e) => setNombre(e.target.value)}
           required 
           />
          </div>

          <div className="campo">
            <label htmlFor="apellido">Apellido</label>
            <input
             type="text"
             id="apellido"
             pattern="[A-Za-zÁÉÍÓÚáéíóúÑñÜü ]+"
             title="Ingrese solamente letras en el apellido"
             placeholder="Ingrese el apellido"
             value={apellido}
             onChange={(e) => setApellido(e.target.value)}
             required 
             />
          </div>

          <div className="campo">
            <label htmlFor="documento">Documento</label>
            <input
              type="text"
              id="documento"
              pattern="[0-9]+"
             title="Ingrese solamente números en el documento"
              placeholder="Ingrese el documento"
              value={documento}
              onChange={(e) => setDocumento(e.target.value)}
              required 
            />
          </div>

          <div className="campo">
            <label htmlFor="telefono">Teléfono</label>
            <input
              type="tel"
              id="telefono"
              pattern="[0-9]+"
              title="Ingrese solamente números en el teléfono"
              placeholder="Ingrese el teléfono"
              value={telefono}
              onChange={(e) => setTelefono(e.target.value)}
              required 
            />
        
          </div>

          <div className="campo">
            <label htmlFor="correo">Correo electrónico</label>
            <input
              type="email"
              id="correo"
              placeholder="Ingrese el correo"
              value={correo}
              onChange={(e) => setCorreo(e.target.value)}
              required 
            />
          </div>

          <div>
            <button type="submit" className="boton">
            {idEditar !== null ? 'Actualizar huésped' : 'Registrar huésped'}
           </button>
           {idEditar !== null && (
  <button
    type="button"
    className="boton"
    onClick={cancelarEdicion}
  >
    Cancelar edición
  </button>
)}
          </div>

        </form>
      </section>
      {/* Tabla de huéspedes registrados */}
      <section className="tarjeta">
        <h2>Huéspedes registrados</h2>

        <table className="tabla-huespedes">
          <thead>
            <tr>
              <th>Nombre</th>
              <th>Apellido</th>
              <th>Documento</th>
              <th>Teléfono</th>
              <th>Correo electrónico</th>
              <th>Acciones</th>
            </tr>
          </thead>

          <tbody>
            {huespedes.map((huesped, index) => (
              <tr key={index}>
                <td>{huesped.nombre}</td>
                <td>{huesped.apellido}</td>
                <td>{huesped.documento}</td>
                <td>{huesped.telefono}</td>
                <td>{huesped.correo}</td>
                <td>
  <button
    type="button"
    className="boton"
    onClick={() => editarHuesped(huesped)}
  >
    Editar
  </button>

  <button
    type="button"
    className="boton"
    onClick={() => eliminarHuesped(huesped.id_Huesped)}
  >
    Eliminar
  </button>
</td>
              </tr>
            ))}
          </tbody>
        </table>
      </section>
    </main>
  )
}

export default App
