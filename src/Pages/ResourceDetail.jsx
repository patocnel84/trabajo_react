import { useEffect, useState } from 'react'
import { useParams, Link } from 'react-router-dom'
import Loader from '../components/Loader.jsx'
import ErrorMessage from '../components/ErrorMessage.jsx'
import { getPokemonByNameOrId, getPokemonSpecies } from '../services/api.js'
import "../styles/detail.css"

export default function ResourceDetail() {
  const { name } = useParams()
  const [pokemon, setPokemon] = useState(null)
  const [species, setSpecies] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    let cancelled = false
    async function load() {
      setLoading(true)
      setError(null)
      try {
        const p = await getPokemonByNameOrId(name)
        const s = await getPokemonSpecies(name)
        if (!cancelled) {
          setPokemon(p)
          setSpecies(s)
        }
      } catch (err) {
        if (!cancelled) setError(err instanceof Error ? err.message : String(err))
      } finally {
        if (!cancelled) setLoading(false)
      }
    }
    load()
    return () => { cancelled = true }
  }, [name])

  if (loading) return <Loader label="Cargando detalle..." />
  if (error) return <ErrorMessage message={error} />
  if (!pokemon) return <ErrorMessage message="No se encontró el recurso." />

  const img =
    pokemon.sprites?.other?.['official-artwork']?.front_default ||
    pokemon.sprites?.front_default ||
    ''

  const flavorEs = species?.flavor_text_entries?.find(
    (f) => f.language?.name === 'es'
  )?.flavor_text?.replace(/\f/g, ' ') ?? 'Sin descripción en español.'

  return (
    <div className="detail">
      <div className="detail__header">
        <img src={img} alt={pokemon.name} className="detail__image" />
        <div>
          <h2>{pokemon.name} <span className="detail__id">Numero {pokemon.id}</span></h2>
          <p className="detail__desc">{flavorEs}</p>
        </div>
      </div>
      <div className="detail__grid">
        <div className="detail__block">
          <h3>Tipo</h3>
          <ul>
            {pokemon.types?.map((t) => <li key={t.slot}>{t.type.name}</li>)}
          </ul>
        </div>
        <div className="detail__block">
          <h3>Habilidades</h3>
          <ul>
            {pokemon.abilities?.map((a) => <li key={a.ability.name}>{a.ability.name}</li>)}
          </ul>
        </div>
        <div className="detail__block">
          <h3>Estadísticas</h3>
          <ul>
            {pokemon.stats?.map((s) => (
              <li key={s.stat.name}>
                <strong>{s.stat.name}:</strong> {s.base_stat}
              </li>
            ))}
          </ul>
        </div>
        <div className="detail__block">
          <h3>Info básica</h3>
          <ul>
            <li><strong>Peso:</strong> {pokemon.weight}</li>
            <li><strong>Altura:</strong> {pokemon.height}</li>
          </ul>
        </div>
      </div>
      <div className="detail__actions">
        <Link to="/" className="btn">Volver al listado</Link>
      </div>
    </div>
  )
}
