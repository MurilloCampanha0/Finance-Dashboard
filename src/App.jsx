import { useState } from "react";
import { useLocalStorage } from "./hooks/useLocalStorage";
import Summary from "./components/Summary";
import TransactionForm from "./components/TransactionForm";
import TransactionFilters from "./components/TransactionFilters";
import TransactionList from "./components/TransactionList";

function App() {
  // Lista persistida no localStorage (não se perde ao recarregar).
  const [transactions, setTransactions] = useLocalStorage("transactions", []);

  // Estados dos filtros (esses não precisam ser salvos).
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("all"); // "all" | "income" | "expense"

  // --- Ações ---

  function handleAddTransaction(newTransaction) {
    // Adiciona a transação no topo da lista.
    setTransactions([newTransaction, ...transactions]);
  }

  function handleDelete(id) {
    setTransactions(transactions.filter((t) => t.id !== id));
  }

  function handleClearAll() {
    // Confirmação para evitar apagar tudo por acidente.
    const confirmed = window.confirm(
      "Tem certeza que deseja apagar todas as transações? Essa ação não pode ser desfeita."
    );
    if (confirmed) {
      setTransactions([]);
    }
  }

  // --- Valores derivados (calculados na renderização, sem estado extra) ---

  const totalIncome = transactions
    .filter((t) => t.type === "income")
    .reduce((sum, t) => sum + t.amount, 0);

  const totalExpense = transactions
    .filter((t) => t.type === "expense")
    .reduce((sum, t) => sum + t.amount, 0);

  const balance = totalIncome - totalExpense;

  // Aplica busca + filtro de tipo sobre a lista original.
  const filteredTransactions = transactions
    .filter((t) => (filter === "all" ? true : t.type === filter))
    .filter((t) =>
      t.description.toLowerCase().includes(search.trim().toLowerCase())
    );

  return (
    <div className="app">
      <header className="header">
        <h1 className="header__title">💰 Finanças Pessoais</h1>
        <p className="header__subtitle">
          Controle simples de entradas e saídas
        </p>
      </header>

      <main className="container">
        <Summary
          totalIncome={totalIncome}
          totalExpense={totalExpense}
          balance={balance}
        />

        <TransactionForm onAddTransaction={handleAddTransaction} />

        <section className="transactions">
          <div className="transactions__head">
            <h2 className="transactions__title">
              Transações
              <span className="transactions__count">
                {transactions.length}
              </span>
            </h2>

            {transactions.length > 0 && (
              <button
                type="button"
                className="btn btn--ghost"
                onClick={handleClearAll}
              >
                Limpar tudo
              </button>
            )}
          </div>

          <TransactionFilters
            search={search}
            onSearchChange={setSearch}
            filter={filter}
            onFilterChange={setFilter}
          />

          <TransactionList
            transactions={filteredTransactions}
            onDelete={handleDelete}
            hasAnyTransaction={transactions.length > 0}
          />
        </section>
      </main>

      <footer className="footer">
        Projeto de portfólio • React + Vite
      </footer>
    </div>
  );
}

export default App;
