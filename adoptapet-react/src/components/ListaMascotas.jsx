import MascotaCard from './MascotaCard'

function ListaMascotas({ mascotas }) {
  return (
    <section className="grid" aria-live="polite">
      {mascotas.length === 0 ? (
        <p className="empty">No hay mascotas que coincidan.</p>
      ) : (
        mascotas.map((mascota) => <MascotaCard key={mascota.id} {...mascota} />)
      )}
    </section>
  )
}

export default ListaMascotas
