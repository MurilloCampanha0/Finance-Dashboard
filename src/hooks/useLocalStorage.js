import { useState, useEffect } from "react";

// Hook customizado que funciona igual ao useState, mas mantém o valor
// salvo no localStorage. Assim os dados não se perdem ao recarregar a página.
//
// Uso:
//   const [lista, setLista] = useLocalStorage("transactions", []);
export function useLocalStorage(key, initialValue) {
  // Lê o valor inicial do localStorage uma única vez (lazy initializer).
  const [value, setValue] = useState(() => {
    try {
      const saved = localStorage.getItem(key);
      return saved ? JSON.parse(saved) : initialValue;
    } catch (error) {
      console.error("Erro ao ler do localStorage:", error);
      return initialValue;
    }
  });

  // Sempre que o valor mudar, salva de volta no localStorage.
  useEffect(() => {
    try {
      localStorage.setItem(key, JSON.stringify(value));
    } catch (error) {
      console.error("Erro ao salvar no localStorage:", error);
    }
  }, [key, value]);

  return [value, setValue];
}
