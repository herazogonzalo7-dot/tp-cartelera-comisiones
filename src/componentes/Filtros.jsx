function Filtros({ turnoActivo, onCambiarTurno }) { //Se muestran los botones de filtrado (todos, mañana, tarde y noche)
  const turnos = ['Todos', 'Mañana', 'Tarde', 'Noche']

  return (
    <div>
      {turnos.map((turno) => (
        <button
          key={turno}
          onClick={() => onCambiarTurno(turno)}
          className={turnoActivo === turno ? 'activo' : ''}
        >
          {turno}
        </button>
      ))}
    </div>
  );
}

export default Filtros;