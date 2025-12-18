const BASE_URL = 'https://pokeapi.co/api/v2'

export async function getPokemonList(limit = 20, offset = 0) {
  const res = await fetch(`${BASE_URL}/pokemon?limit=${limit}&offset=${offset}`)
  if (!res.ok) throw new Error('No se pudo obtener la lista de Pokémon')
  return res.json()
}

export async function getPokemonByNameOrId(nameOrId) {
  const res = await fetch(`${BASE_URL}/pokemon/${nameOrId}`)
  if (!res.ok) throw new Error('Pokémon no encontrado')
  return res.json()
}

export async function getPokemonSpecies(nameOrId) {
  const res = await fetch(`${BASE_URL}/pokemon-species/${nameOrId}`)
  if (!res.ok) throw new Error('Species no encontrada')
  return res.json()
}

export async function searchPokemon(query) {
  const q = String(query).trim().toLowerCase()
  if (!q) return null
  try {
    const data = await getPokemonByNameOrId(q)
    return data
  } catch {
    return null
  }
}
