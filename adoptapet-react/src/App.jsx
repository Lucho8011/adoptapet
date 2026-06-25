import { useMemo, useState } from 'react'
import { mascotas } from './data/mascotas'
import FiltroEspecie from './components/FiltroEspecie'
import ListaMascotas from './components/ListaMascotas'
import './App.css'

function App() {
  const [filtroEspecie, setFiltroEspecie] = useState('Todas')
  const [soloUrgentes, setSoloUrgentes] = useState(false)
  const [busqueda, setBusqueda] = useState('')

  const normalizarTexto = (texto) =>
    texto
      .toLowerCase()
      .normalize('NFD')
      .replace(/\p{Diacritic}/gu, '')
      .trim()
      .slice(0, 40)

  const especies = useMemo(() => {
    const base = new Set(mascotas.map((mascota) => mascota.especie))
    return ['Todas', ...Array.from(base)]
  }, [])

  const mascotasFiltradas = useMemo(() => {
    const busquedaNormalizada = normalizarTexto(busqueda)
    return mascotas.filter((mascota) => {
      const coincideEspecie =
        filtroEspecie === 'Todas' || mascota.especie === filtroEspecie
      const coincideUrgente = !soloUrgentes || mascota.adopcionUrgente
      const coincideNombre = busquedaNormalizada
        ? normalizarTexto(mascota.nombre).includes(busquedaNormalizada)
        : true
      return coincideEspecie && coincideUrgente && coincideNombre
    })
  }, [filtroEspecie, soloUrgentes, busqueda])

  return (
    <div className="app">
      <header className="hero">
        <div className="hero__content">
          <p className="hero__tag">Refugio AdoptaPet</p>
          <h1>Encuentra un hogar lleno de cariño</h1>
          <p className="hero__subtitle">
            Cada historia importa. Descubre perros, gatos y otros compañeros
            esperando una segunda oportunidad. Destacamos adopciones urgentes
            para que el amor llegue a tiempo.
          </p>
          <div className="hero__actions">
            <button className="primary" type="button">
              Ver mascotas
            </button>
            <button className="ghost" type="button">
              Cómo adoptar
            </button>
          </div>
        </div>
        <div className="hero__card" aria-hidden="true">
          <h2>Adopciones urgentes</h2>
          <p>
            {mascotas.filter((mascota) => mascota.adopcionUrgente).length} casos
            necesitan un hogar pronto. Tu compañía puede cambiar su vida.
          </p>
          <div className="hero__badges">
            <span>Cuidados veterinarios</span>
            <span>Evaluación amorosa</span>
            <span>Seguimiento cercano</span>
          </div>
        </div>
      </header>

      <FiltroEspecie
        especies={especies}
        filtroEspecie={filtroEspecie}
        onFiltroChange={setFiltroEspecie}
        busqueda={busqueda}
        onBusquedaChange={setBusqueda}
        soloUrgentes={soloUrgentes}
        onSoloUrgentesChange={setSoloUrgentes}
        totalMascotas={mascotas.length}
        totalFiltradas={mascotasFiltradas.length}
      />

      <ListaMascotas mascotas={mascotasFiltradas} />

      <section className="info" aria-label="Proceso de adopción">
        <div>
          <h2>Un proceso seguro, humano y cercano</h2>
          <p>
            Acompañamos cada adopción con cariño. Verificamos el entorno,
            entregamos orientación y seguimos en contacto para que la relación
            sea duradera y feliz.
          </p>
        </div>
        <ul>
          <li>
            <strong>Registro confiable:</strong> validamos la identidad de cada
            adoptante.
          </li>
          <li>
            <strong>Apoyo veterinario:</strong> entregamos historial médico y
            vacunas al día.
          </li>
          <li>
            <strong>Seguimiento:</strong> acompañamos la adaptación con cariño.
          </li>
        </ul>
      </section>
    </div>
  )
}

export default App
