import { Link } from '@tanstack/react-router'

export default function Navbar() {
  return (
    <nav>
      <Link to="/">Home</Link>
      <Link to="/repuestos">Repuestos</Link>
    </nav>
  )
}