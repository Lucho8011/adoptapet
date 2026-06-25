function FiltroEspecie({
  especies,
  filtroEspecie,
  onFiltroChange,
  soloUrgentes,
  onSoloUrgentesChange,
  totalMascotas,
  totalFiltradas,
}) {
  return (
    <section className="filters" aria-label="Filtrar mascotas">
      <div className="filters__group">
        <label htmlFor="especie">Especie</label>
        <select
          id="especie"
          value={filtroEspecie}
          onChange={(event) => onFiltroChange(event.target.value)}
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
          onChange={(event) => onSoloUrgentesChange(event.target.checked)}
        />
        <span>Solo adopción urgente</span>
      </label>
      <p className="filters__summary">
        Mostrando {totalFiltradas} de {totalMascotas} mascotas.
      </p>
    </section>
  )
}

export default FiltroEspecie
