// Barra de filtros: busca por descrição + filtro por tipo.
// Componente "controlado": o App guarda os valores e passa para cá.
function TransactionFilters({ search, onSearchChange, filter, onFilterChange }) {
  const options = [
    { value: "all", label: "Todas" },
    { value: "income", label: "Entradas" },
    { value: "expense", label: "Saídas" },
  ];

  return (
    <div className="filters">
      <input
        type="text"
        className="filters__search"
        placeholder="Buscar por descrição..."
        value={search}
        onChange={(e) => onSearchChange(e.target.value)}
      />

      <div className="filters__tabs">
        {options.map((option) => (
          <button
            key={option.value}
            type="button"
            className={`filters__tab ${
              filter === option.value ? "is-active" : ""
            }`}
            onClick={() => onFilterChange(option.value)}
          >
            {option.label}
          </button>
        ))}
      </div>
    </div>
  );
}

export default TransactionFilters;
