import Etiqueta from './Etiqueta'

function TarjetaComision({ comision, onInscribir }) { //Representa una comisión individual 
  const { id, nombre, profe, cupo, inscriptos, turno, nivel } = comision //Se desestructura las propiedades del objeto comisión
  const disponibles = cupo - inscriptos
  const sinCupo = inscriptos >= cupo

  return (
    <div className="tarjeta">
      <h3>{nombre}</h3>
      <p>Profesor: {profe}</p>

      {/* Uso obligatorio de Etiqueta (Punto 4.6) */}
      <div>
        <Etiqueta texto={`Turno: ${turno}`} tipo="turno" />
        <Etiqueta texto={`Nivel: ${nivel}`} tipo="nivel" />
      </div>

      {/* 1. Ternario (Punto 4.5) */}
      <p>
        {sinCupo ? "Sin cupo" : `Lugares disponibles: ${disponibles}`}
      </p>

      {/* 2. Operador && (Punto 4.5) */}
      {disponibles > 0 && disponibles <= 3 && (
        <p className="alerta">¡Últimos lugares!</p>
      )}

      {/* 3. Deshabilitar botón + Llamada a onInscribir (Punto 4.5) */}
      <button 
        disabled={sinCupo} 
        onClick={() => onInscribir(id)}
      >
        Inscribirme
      </button>
    </div>
  );
}

export default TarjetaComision