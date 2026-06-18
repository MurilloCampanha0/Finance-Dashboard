import { formatBRL } from "../utils/format";

// Cards superiores com o resumo financeiro.
// Recebe os totais já calculados via props (o App é quem faz a conta).
function Summary({ totalIncome, totalExpense, balance }) {
  return (
    <section className="summary">
      <div className="card card--income">
        <span className="card__label">Entradas</span>
        <strong className="card__value">{formatBRL(totalIncome)}</strong>
      </div>

      <div className="card card--expense">
        <span className="card__label">Saídas</span>
        <strong className="card__value">{formatBRL(totalExpense)}</strong>
      </div>

      <div className={`card card--balance ${balance < 0 ? "is-negative" : ""}`}>
        <span className="card__label">Saldo atual</span>
        <strong className="card__value">{formatBRL(balance)}</strong>
      </div>
    </section>
  );
}

export default Summary;
