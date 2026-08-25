//Componentes importados
import { useState } from 'react'
import { comisiones as datosIniciales } from './datos'
import Encabezado from './componentes/Encabezado'
import Filtros from './componentes/Filtros'
import ListaComisiones from './componentes/ListaComisiones'
import SinResultados from './componentes/SinResultados'

function App() { //Es el componente principal 
  const [listaComisiones, setListaComisiones] = useState(datosIniciales) //Estado para la lista de comisiones
  const [turnoActivo, setTurnoActivo] = useState('Todos') //Estado para el filtro de turno

  //Valores calculados en cada render
  const totalComisiones = listaComisiones.length
  const totalDisponibles = listaComisiones.filter(
    (c) => c.inscriptos < c.cupo
  ).length

  //Filtrado de las comisiones según el turno que seleccione el usuario 
  const comisionesFiltradas = listaComisiones.filter((comision) => {
    if (turnoActivo === 'Todos') return true
    return comision.turno.toLowerCase() === turnoActivo.toLowerCase()
  })

  //Actualiza el estado de inscripción utilizando .map
  const handleInscribir = (id) => {
    setListaComisiones((prev) =>
      prev.map((c) =>
        c.id === id ? { ...c, inscriptos: c.inscriptos + 1 } : c
      )
    )
  }

  return (
    <div>
      <Encabezado
        titulo="Cartelera de Comisiones"
        totalComisiones={totalComisiones}
        totalDisponibles={totalDisponibles}
      />

      <Filtros
        turnoActivo={turnoActivo}
        onCambiarTurno={setTurnoActivo}
      />

      {/* Condicional para SinResultados (Punto 4.7) */}
      {comisionesFiltradas.length === 0 ? (
        <SinResultados />
      ) : (
        <ListaComisiones
          comisiones={comisionesFiltradas}
          onInscribir={handleInscribir}
        />
      )}
    </div>
  );
}

export default App