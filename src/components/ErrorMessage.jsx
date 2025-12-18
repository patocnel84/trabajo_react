export default function ErrorMessage({ message }) {
  if (!message) return null
  return (
    <div className="error">
      <p>{message}</p>
    </div>
  )
}
