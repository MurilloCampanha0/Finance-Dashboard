import { formatBRL, formatDate } from "../utils/format";

// Uma linha da lista de transações.
// Mostra descrição, data, valor (com cor por tipo) e botão de excluir.
function TransactionItem({ transaction, onDelete }) {
  const isIncome = transaction.type === "income";

  return (
    <li className={`item ${isIncome ? "item--income" : "item--expense"}`}>
      <div className="item__info">
        <span className="item__description">{transaction.description}</span>
        <span className="item__date">{formatDate(transaction.date)}</span>
      </div>

      <div className="item__right">
        <span className="item__amount">
          {isIncome ? "+" : "-"} {formatBRL(transaction.amount)}
        </span>
        <button
          type="button"
          className="item__delete"
          onClick={() => onDelete(transaction.id)}
          aria-label="Excluir transação"
          title="Excluir"
        >
          ×
        </button>
      </div>
    </li>
  );
}

export default TransactionItem;
