import { pessoa } from '../dados'

function Rodape() {
  return (
    <footer className="rodape">
      <p>
        {pessoa.nome} · {pessoa.cidade} · {pessoa.ano}
      </p>
    </footer>
  )
}

export default Rodape
