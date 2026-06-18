import { useState } from "react";
import { today } from "../utils/format";

// Formulário de cadastro de transações.
// Mantém seu próprio estado local e só "avisa" o App (via onAddTransaction)
// quando os dados são válidos.
function TransactionForm({ onAddTransaction }) {
  const [description, setDescription] = useState("");
  const [amount, setAmount] = useState("");
  const [type, setType] = useState("income");
  const [date, setDate] = useState(today());
  const [error, setError] = useState("");

  function handleSubmit(event) {
    event.preventDefault();

    // Validação simples: descrição não pode ser vazia...
    if (!description.trim()) {
      setError("Informe uma descrição.");
      return;
    }

    // ...e o valor precisa ser um número maior que zero.
    const numericAmount = Number(amount);
    if (!amount || numericAmount <= 0) {
      setError("O valor deve ser maior que zero.");
      return;
    }

    // Tudo certo: monta a transação e envia para o App.
    onAddTransaction({
      id: crypto.randomUUID(),
      description: description.trim(),
      amount: numericAmount,
      type,
      date,
    });

    // Limpa o formulário para o próximo cadastro.
    setDescription("");
    setAmount("");
    setType("income");
    setDate(today());
    setError("");
  }

  return (
    <form className="form" onSubmit={handleSubmit}>
      <h2 className="form__title">Nova transação</h2>

      <div className="form__row">
        <label className="field">
          <span className="field__label">Descrição</span>
          <input
            type="text"
            placeholder="Ex: Salário, Mercado..."
            value={description}
            onChange={(e) => setDescription(e.target.value)}
          />
        </label>

        <label className="field field--small">
          <span className="field__label">Valor (R$)</span>
          <input
            type="number"
            min="0"
            step="0.01"
            placeholder="0,00"
            value={amount}
            onChange={(e) => setAmount(e.target.value)}
          />
        </label>
      </div>

      <div className="form__row">
        <label className="field field--small">
          <span className="field__label">Tipo</span>
          <select value={type} onChange={(e) => setType(e.target.value)}>
            <option value="income">Entrada</option>
            <option value="expense">Saída</option>
          </select>
        </label>

        <label className="field field--small">
          <span className="field__label">Data</span>
          <input
            type="date"
            value={date}
            onChange={(e) => setDate(e.target.value)}
          />
        </label>

        <button type="submit" className="btn btn--primary">
          Adicionar
        </button>
      </div>

      {error && <p className="form__error">{error}</p>}
    </form>
  );
}

export default TransactionForm;
