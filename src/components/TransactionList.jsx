import TransactionItem from "./TransactionItem";

// Lista de transações. Cuida também do "estado vazio":
// uma mensagem amigável quando não há nada para mostrar.
function TransactionList({ transactions, onDelete, hasAnyTransaction }) {
  if (transactions.length === 0) {
    // Mensagem diferente dependendo do motivo da lista estar vazia:
    // - nenhuma transação cadastrada ainda
    // - ou os filtros não encontraram resultados
    const message = hasAnyTransaction
      ? "Nenhuma transação encontrada para esse filtro."
      : "Nenhuma transação ainda. Cadastre a primeira no formulário acima.";

    return <p className="list__empty">{message}</p>;
  }

  return (
    <ul className="list">
      {transactions.map((transaction) => (
        <TransactionItem
          key={transaction.id}
          transaction={transaction}
          onDelete={onDelete}
        />
      ))}
    </ul>
  );
}

export default TransactionList;
