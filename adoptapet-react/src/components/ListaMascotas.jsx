import MascotaCard from './MascotaCard'

function ListaMascotas({ mascotas }) {
  return (
    <section className="grid" aria-live="polite">
      {mascotas.map((mascota) => (
        <MascotaCard key={mascota.id} {...mascota} />
      ))}
    </section>
  )
}

export default ListaMascotas
