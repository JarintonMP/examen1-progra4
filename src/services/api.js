export const fetchParts = async () => {
  const res = await fetch(import.meta.env.VITE_API_URL, {
    headers: {
      'X-Access-Key': import.meta.env.VITE_JSONBIN_ACCESS_KEY,
    },
  })

  if (!res.ok) {
    throw new Error('Error al obtener datos')
  }

  const data = await res.json()

  console.log("API RESPONSE:", data)

  return data.record.articles || []
}