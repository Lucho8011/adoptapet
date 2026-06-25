import { useMemo, useState } from 'react'
import { mascotas } from './data/mascotas'
import './App.css'

function App() {
  const [filtroEspecie, setFiltroEspecie] = useState('Todas')
  const [soloUrgentes, setSoloUrgentes] = useState(false)

  const especies = useMemo(() => {
    const base = new Set(mascotas.map((mascota) => mascota.especie))
    return ['Todas', ...Array.from(base)]
  }, [])

  const mascotasFiltradas = useMemo(() => {
    return mascotas.filter((mascota) => {
      const coincideEspecie =
        filtroEspecie === 'Todas' || mascota.especie === filtroEspecie
      const coincideUrgente = !soloUrgentes || mascota.adopcionUrgente
      return coincideEspecie && coincideUrgente
    })
  }, [filtroEspecie, soloUrgentes])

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

      <section className="filters" aria-label="Filtrar mascotas">
        <div className="filters__group">
          <label htmlFor="especie">Especie</label>
          <select
            id="especie"
            value={filtroEspecie}
            onChange={(event) => setFiltroEspecie(event.target.value)}
          >
            {especies.map((especie) => (
              <option key={especie} value={especie}>
                {especie}
              </option>
            ))}
          </select>
        </div>
        <label className="filters__toggle">
          <input
            type="checkbox"
            checked={soloUrgentes}
            onChange={(event) => setSoloUrgentes(event.target.checked)}
          />
          <span>Solo adopción urgente</span>
        </label>
        <p className="filters__summary">
          Mostrando {mascotasFiltradas.length} de {mascotas.length} mascotas.
        </p>
      </section>

      <section className="grid" aria-live="polite">
        {mascotasFiltradas.map((mascota) => (
          <article
            key={mascota.id}
            className={`card ${mascota.adopcionUrgente ? 'card--urgent' : ''}`}
          >
            <div className="card__header">
              <div>
                <p className="card__species">{mascota.especie}</p>
                <h3>{mascota.nombre}</h3>
                <p className="card__breed">{mascota.raza}</p>
              </div>
              {mascota.adopcionUrgente && (
                <span className="card__badge" aria-label="Adopción urgente">
                  Urgente
                </span>
              )}
            </div>
            <p className="card__description">{mascota.descripcion}</p>
            <p className="card__meta">Edad: {mascota.edad} años</p>
            <ul className="card__tags">
              {mascota.caracteristicas.map((caracteristica) => (
                <li key={caracteristica}>{caracteristica}</li>
              ))}
            </ul>
            <button className="secondary" type="button">
              Conocer a {mascota.nombre}
            </button>
          </article>
        ))}
      </section>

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
