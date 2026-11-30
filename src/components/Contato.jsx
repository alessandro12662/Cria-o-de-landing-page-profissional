import { contatos } from '../dados'

function Contato() {
  return (
    <section id="contato" className="secao secao-cinza">
      <div className="container">
        <h2 className="titulo-secao">Contato</h2>
        <ul className="lista-contatos">
          {contatos.map((contato) => (
            <li key={contato.id}>
              <strong>{contato.nome}: </strong>
              <a href={contato.link}>
                {contato.texto}
              </a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}

export default Contato
