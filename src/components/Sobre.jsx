import { sobre } from '../dados'

function Sobre() {
  return (
    <section id="sobre" className="secao">
      <div className="container">
        <h2 className="titulo-secao">Sobre mim</h2>
        <p className="texto-sobre">{sobre.texto}</p>
      </div>
    </section>
  )
}

export default Sobre
