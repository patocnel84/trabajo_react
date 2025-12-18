import { useState } from 'react'

export default function SearchBar({ onSearch }) {
  const [query, setQuery] = useState('')

  function handleSubmit(e) {
    e.preventDefault()
    onSearch?.(query)
  }

  return (
    <form className="searchbar" onSubmit={handleSubmit}>
      <input
        type="text"
        placeholder="Buscar Pokémon por nombre o número"
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        aria-label="Buscar Pokémon"
      />
      <button type="submit">Buscar</button>
    </form>
  )
}
