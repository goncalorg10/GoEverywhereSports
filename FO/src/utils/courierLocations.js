const COURIER_LOCATIONS = [
  { lat: 38.7077, lng: -9.1365 }, // Praça do Comércio
  { lat: 38.7267, lng: -9.1503 }, // Parque Eduardo VII
  { lat: 38.7686, lng: -9.0955 }, // Parque das Nações
  { lat: 38.6964, lng: -9.2048 }, // Belém
  { lat: 38.7132, lng: -9.1387 }, // Rossio
  { lat: 38.7367, lng: -9.1446 }, // Saldanha
  { lat: 38.7139, lng: -9.1334 }, // Alfama
  { lat: 38.7140, lng: -9.1620 }, // Campo de Ourique
  { lat: 38.7186, lng: -9.1439 }, // Av. da Liberdade
  { lat: 38.7529, lng: -9.1841 }, // Benfica
]

export function getCourierLocation(user) {
  const key = user?.username ?? user?.email ?? String(user?.id ?? '')
  let hash = 0
  for (let i = 0; i < key.length; i++) hash = (hash * 31 + key.charCodeAt(i)) >>> 0
  return COURIER_LOCATIONS[hash % COURIER_LOCATIONS.length]
}
