import { pessoa, menu } from '../dados'

function Cabecalho() {
  return (
    <header className="cabecalho">
      <div className="container cabecalho-conteudo">
        <a href="#inicio" className="logo">
          {pessoa.nome}
        </a>
        <nav>
          <ul className="menu">
            {menu.map((item) => (
              <li key={item.id}>
                <a href={item.href}>{item.texto}</a>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </header>
  )
}

export default Cabecalho
