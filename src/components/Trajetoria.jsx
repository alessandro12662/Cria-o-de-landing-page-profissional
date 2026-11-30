import { trajetoria } from '../dados'

function Trajetoria() {
  return (
    <section id="trajetoria" className="secao">
      <div className="container">
        <h2 className="titulo-secao">Trajetória</h2>
        <ol className="linha-do-tempo">
          {trajetoria.map((marco) => (
            <li key={marco.id}>
              <span className="ano">{marco.ano}</span>
              <h3>{marco.titulo}</h3>
              <p>{marco.descricao}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}

export default Trajetoria
