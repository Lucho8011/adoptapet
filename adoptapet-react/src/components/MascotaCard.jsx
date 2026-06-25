import PropTypes from 'prop-types'

function MascotaCard({
  nombre,
  raza,
  edad,
  especie,
  descripcion,
  caracteristicas,
  adopcionUrgente,
}) {
  const especieClase = `card--${especie.toLowerCase()}`
  return (
    <article
      className={`card ${especieClase} ${
        adopcionUrgente ? 'card--urgent' : ''
      }`}
    >
      <div className="card__header">
        <div>
          <p className="card__species">{especie}</p>
          <h3>{nombre}</h3>
          <p className="card__breed">{raza}</p>
        </div>
        {adopcionUrgente && (
          <span className="card__badge" aria-label="Adopción urgente">
            Urgente
          </span>
        )}
      </div>
      <p className="card__description">{descripcion}</p>
      <p className="card__meta">Edad: {edad} años</p>
      <ul className="card__tags">
        {caracteristicas.map((caracteristica) => (
          <li key={caracteristica}>{caracteristica}</li>
        ))}
      </ul>
      <button className="secondary" type="button">
        Conocer a {nombre}
      </button>
    </article>
  )
}

MascotaCard.propTypes = {
  nombre: PropTypes.string,
  raza: PropTypes.string,
  edad: PropTypes.number,
  especie: PropTypes.oneOf(['Perro', 'Gato', 'Otro']),
  descripcion: PropTypes.string,
  caracteristicas: PropTypes.arrayOf(PropTypes.string),
  adopcionUrgente: PropTypes.bool,
}

MascotaCard.defaultProps = {
  nombre: 'Sin nombre',
  raza: 'Sin raza',
  edad: 0,
  especie: 'Otro',
  descripcion: 'Sin descripción disponible.',
  caracteristicas: [],
  adopcionUrgente: false,
}

export default MascotaCard
