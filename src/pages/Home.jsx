import { useNavigate } from '@tanstack/react-router'

export default function Home() {
  const navigate = useNavigate()

  return (
    <div>
      <h1>Home</h1>

      <button onClick={() => navigate({ to: '/repuestos' })}>
        Ver repuestos
      </button>
    </div>
  )
}