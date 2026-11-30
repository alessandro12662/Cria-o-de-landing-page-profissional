import { projetos } from '../dados'
import CardProjeto from './CardProjeto'

function Projetos() {
  return (
    <section id="projetos" className="secao secao-cinza">
      <div className="container">
        <h2 className="titulo-secao">Projetos</h2>
        <div className="grade">
          {projetos.map((projeto) => (
            <CardProjeto
              key={projeto.id}
              nome={projeto.nome}
              descricao={projeto.descricao}
              imagem={projeto.imagem}
              alt={projeto.alt}
              tecnologias={projeto.tecnologias}
              github={projeto.github}
              online={projeto.online}
            />
          ))}
        </div>
      </div>
    </section>
  )
}

export default Projetos
