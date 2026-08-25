function Encabezado({ titulo, totalComisiones, totalDisponibles }) { //Se muestra solamente el título y los contadores. Recibe los datos a través de props 
  return (
    <header>
      <h1>{titulo}</h1>
      <p>
        Total de comisiones: {totalComisiones} | Disponibles: {totalDisponibles}
      </p>
    </header>
  );
}

export default Encabezado