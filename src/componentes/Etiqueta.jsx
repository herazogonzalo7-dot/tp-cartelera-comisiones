function Etiqueta({ texto, tipo }) { //Permite renderizar etiquetas con estilos que cambian de forma dinámica 
  return <span className={`etiqueta etiqueta-${tipo}`}>{texto}</span>
}

export default Etiqueta