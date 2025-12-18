import ResourceCard from './ResourceCard.jsx'

export default function ResourceList({ items = [] }) {
  if (!items.length) {
    return <p className="empty">No hay resultados para mostrar.</p>
  }

  return (
    <section className="grid">
      {items.map((pokemon) => (
        <ResourceCard key={pokemon.id ?? pokemon.name} pokemon={pokemon} />
      ))}
    </section>
  )
}
