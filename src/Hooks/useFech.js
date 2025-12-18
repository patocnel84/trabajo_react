import { useEffect, useState } from 'react'

export default function useFech(fn, deps = []) {
  const [data, setData] = useState(null)
  const [loading, setLoading] = useState(Boolean(fn))
  const [error, setError] = useState(null)

  useEffect(() => {
    let cancelled = false
    async function run() {
      if (!fn) return
      setLoading(true)
      setError(null)
      try {
        const result = await fn()
        if (!cancelled) setData(result)
      } catch (err) {
        if (!cancelled) setError(err instanceof Error ? err.message : String(err))
      } finally {
        if (!cancelled) setLoading(false)
      }
    }
    run()
    return () => {
      cancelled = true
    }
  }, deps)

  return { data, loading, error, setData }
}
