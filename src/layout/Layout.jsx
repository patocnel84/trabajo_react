import { Link, Outlet } from 'react-router-dom'

export default function Layout() {
  return (
    <div className="layout">
      <header className="header">
        <Link to="/" className="brand">
          POKE API WEB
        </Link>
        <nav className="nav">
          <Link to="/">Inicio</Link>
        </nav>
      </header>
      <main className="container">
        <Outlet />
      </main>
      <footer className="footer">
        <small>POKE API WEB © {new Date().getFullYear()}</small>
      </footer>
    </div>
  )
}
