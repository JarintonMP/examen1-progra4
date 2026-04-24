import { useEffect, useState } from 'react'
import { fetchParts } from '../services/api'

export default function CarParts() {
  const [parts, setParts] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  const [search, setSearch] = useState("")
  const [visibleCount, setVisibleCount] = useState(10)

  useEffect(() => {
    const load = async () => {
      try {
        const data = await fetchParts()
        setParts(data)
      } catch (err) {
        setError(err.message)
      } finally {
        setLoading(false)
      }
    }

    load()
  }, [])

  if (loading) return <p>Cargando repuestos...</p>
  if (error) return <p>Error: {error}</p>

  // 🔥 filtrado por búsqueda
  const filteredParts = parts.filter((item) =>
    item.articleProductName
      .toLowerCase()
      .includes(search.toLowerCase())
  )

  return (
    <div>
      <h1>Repuestos de Carro</h1>

      {/* 🔥 SEARCH */}
      <input
        type="text"
        placeholder="Buscar repuesto..."
        value={search}
        onChange={(e) => {
          setSearch(e.target.value)
          setVisibleCount(10) // reset paginación al buscar
        }}
        style={{ marginBottom: "20px", padding: "8px", width: "250px" }}
      />

      {/* 🔥 EMPTY STATE */}
      {filteredParts.length === 0 ? (
        <p>No se encontraron repuestos</p>
      ) : (
        <>
          
          {filteredParts.slice(0, visibleCount).map((item) => (
            <div key={item.articleId} style={{ marginBottom: "20px" }}>

              <h3>{item.articleProductName}</h3>

              <p><b>Código:</b> {item.articleNo}</p>
              <p><b>Proveedor:</b> {item.supplierName}</p>

              <img
                src={item.s3image}
                alt={item.articleProductName}
                width="200"
              />
            </div>
          ))}

          {visibleCount < filteredParts.length && (
            <button
              onClick={() => setVisibleCount(prev => prev + 10)}
              style={{ padding: "10px", marginTop: "10px" }}
            >
              Ver más
            </button>
          )}
        </>
      )}
    </div>
  )
}