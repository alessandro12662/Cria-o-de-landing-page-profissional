import { pessoa } from '../dados'

function Inicio() {
  return (
    <section id="inicio" className="secao">
      <div className="container inicio-conteudo">
        <div className="inicio-texto">
          <p>Olá, eu sou</p>
          <h1>{pessoa.nome}</h1>
          <h2>{pessoa.titulo}</h2>
          <p className="frase">{pessoa.frase}</p>
          <div className="botoes">
            <a href="#projetos" className="botao">
              Ver projetos
            </a>
            <a href="#contato" className="botao botao-claro">
              Entrar em contato
            </a>
          </div>
        </div>
        <img className="foto" src={pessoa.foto} alt={pessoa.fotoAlt} />
      </div>
    </section>
  )
}

export default Inicio
