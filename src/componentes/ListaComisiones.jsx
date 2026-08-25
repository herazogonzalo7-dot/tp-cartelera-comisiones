import TarjetaComision from './TarjetaComision'

function ListaComisiones({ comisiones, onInscribir }) { //Reocrre el arreglo de filtrados y renderiza una tarjetaComision
  return (
    <div className="lista-comisiones">
      {comisiones.map((comision) => (
        <TarjetaComision
          key={comision.id}
          comision={comision}
          onInscribir={onInscribir}
        />
      ))}
    </div>
  );
}

export default ListaComisiones