import { useEffect, useState } from 'react'
import SearchBar from '../components/SearchBar.jsx'
import Loader from '../components/Loader.jsx'
import ErrorMessage from '../components/ErrorMessage.jsx'
import ResourceList from '../components/ResourceList.jsx'
import { getPokemonList, getPokemonByNameOrId, searchPokemon } from '../services/api.js'

export default function Home() {
  const [items, setItems] = useState([])
  const [loadingList, setLoadingList] = useState(true)
  const [errorList, setErrorList] = useState(null)

  useEffect(() => {
    let cancelled = false
    async function load() {
      setLoadingList(true)
      setErrorList(null)
      try {
        const list = await getPokemonList(20, 0)
        const detailPromises = list.results.map((p) => getPokemonByNameOrId(p.name))
        const detailed = await Promise.all(detailPromises)
        if (!cancelled) setItems(detailed)
      } catch (err) {
        if (!cancelled) setErrorList(err instanceof Error ? err.message : String(err))
      } finally {
        if (!cancelled) setLoadingList(false)
      }
    }
    load()
    return () => { cancelled = true }
  }, [])

  async function handleSearch(query) {
    if (!query.trim()) return
    setLoadingList(true)
    setErrorList(null)
    try {
      const result = await searchPokemon(query)
      if (!result) {
        setItems([])
        setErrorList('No se encontró ningún Pokémon con ese nombre.')
      } else {
        setItems([result])
      }
    } catch (err) {
      setErrorList(err instanceof Error ? err.message : String(err))
    } finally {
      setLoadingList(false)
    }
  }

  return (
    <div className="page">
      <SearchBar onSearch={handleSearch} />
      {loadingList && <Loader label="Cargando recursos..." />}
      {errorList && <ErrorMessage message={errorList} />}
      {!loadingList && !errorList && <ResourceList items={items} />}
    </div>
  )
}
