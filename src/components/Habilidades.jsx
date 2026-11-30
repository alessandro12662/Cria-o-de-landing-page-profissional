import { habilidades } from '../dados'

function Habilidades() {
  return (
    <section id="habilidades" className="secao">
      <div className="container">
        <h2 className="titulo-secao">Habilidades</h2>
        <div className="grade">
          {habilidades.map((grupo) => (
            <article key={grupo.id} className="card">
              <h3>{grupo.grupo}</h3>
              <ul className="lista-habilidades">
                {grupo.itens.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Habilidades
