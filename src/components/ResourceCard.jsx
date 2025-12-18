import { Link } from 'react-router-dom'

export default function ResourceCard({ pokemon }) {
  if (!pokemon) return null

  const { id, name, sprites, types = [] } = pokemon

  const img =
    sprites?.other?.['official-artwork']?.front_default ||
    sprites?.front_default ||
    ''

  return (
    <article className="card">
      <div className="card__image">
        {img ? <img src={img} alt={name} loading="lazy" /> : <div className="card__placeholder">Sin imagen</div>}
      </div>
      <div className="card__content">
        <h3 className="card__title">{name} <span className="card__id">{id}</span></h3>
        <ul className="card__meta">
          <li><strong>Tipos:</strong> {types.map(t => t.type.name).join(', ') || 'N/A'}</li>
        </ul>
        <div className="card__actions">
          <Link to={`/pokemon/${name}`} className="btn">Ver detalle</Link>
        </div>
      </div>
    </article>
  )
}
