import { createContext, useContext, useReducer } from "react";

const TarefasContext = createContext(null);

// Atualiza a lista de forma imutável conforme a ação recebida.
function tarefasReducer(tarefas, acao) {
  switch (acao.tipo) {
    case "adicionar":
      return [...tarefas, acao.tarefa];
    case "alternar-conclusao":
      return tarefas.map((tarefa) =>
        tarefa.id === acao.id
          ? { ...tarefa, concluida: !tarefa.concluida }
          : tarefa,
      );
    default:
      throw new Error(`Ação de tarefas desconhecida: ${acao.tipo}`);
  }
}

// Compartilha a lista de tarefas e suas ações com os componentes da aplicação.
export function TarefasProvider({ children }) {
  const [tarefas, dispatch] = useReducer(tarefasReducer, []);

  function adicionarTarefa(nome) {
    dispatch({
      tipo: "adicionar",
      tarefa: {
        id: crypto.randomUUID(),
        nome,
        concluida: false,
      },
    });
  }

  function alternarConclusao(id) {
    dispatch({ tipo: "alternar-conclusao", id });
  }

  return (
    <TarefasContext.Provider
      value={{ tarefas, adicionarTarefa, alternarConclusao }}
    >
      {children}
    </TarefasContext.Provider>
  );
}

export function useTarefas() {
  const contexto = useContext(TarefasContext);

  if (contexto === null) {
    throw new Error("useTarefas deve ser usado dentro de TarefasProvider.");
  }

  return contexto;
}
