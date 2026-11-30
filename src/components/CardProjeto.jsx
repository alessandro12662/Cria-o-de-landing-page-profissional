function CardProjeto(props) {
  const { nome, descricao, imagem, alt, tecnologias, github, online } = props

  return (
    <article className="card card-projeto">
      <img src={imagem} alt={alt} />
      <h3>{nome}</h3>
      <p>{descricao}</p>
      <ul className="tecnologias">
        {tecnologias.map((tec) => (
          <li key={tec}>{tec}</li>
        ))}
      </ul>
      <div className="links">
        <a href={github} target="_blank" rel="noreferrer">
          Código no GitHub
        </a>
        {online && (
          <a href={online} target="_blank" rel="noreferrer">
            Ver online
          </a>
        )}
      </div>
    </article>
  )
}

export default CardProjeto
