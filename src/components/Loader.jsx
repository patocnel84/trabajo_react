export default function Loader({ label = 'Cargando...' }) {
  return (
    <div className="loader">
      <span className="spinner" aria-hidden="true" />
      <span>{label}</span>
    </div>
  )
}
