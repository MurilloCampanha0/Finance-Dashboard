// Funções utilitárias de formatação.
// Centralizar aqui evita repetir a mesma lógica espalhada pelos componentes.

// Formata um número como moeda brasileira (ex: 1500 -> "R$ 1.500,00")
export function formatBRL(value) {
  return Number(value).toLocaleString("pt-BR", {
    style: "currency",
    currency: "BRL",
  });
}

// Formata uma data ISO (ex: "2025-06-17") para o formato brasileiro (17/06/2025)
export function formatDate(isoDate) {
  if (!isoDate) return "";
  const [year, month, day] = isoDate.split("-");
  return `${day}/${month}/${year}`;
}

// Retorna a data de hoje no formato "YYYY-MM-DD" (usado como valor padrão do input)
export function today() {
  return new Date().toISOString().split("T")[0];
}
