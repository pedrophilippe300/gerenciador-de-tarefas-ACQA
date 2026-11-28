import { useTarefas } from "../context/TarefasContext.jsx";
import Tarefa from "./Tarefa.jsx";

// Filtra as tarefas pelo status selecionado e exibe a lista ou uma mensagem vazia.
function ListaDeTarefas({ filtro }) {
  const { tarefas } = useTarefas();
  const tarefasFiltradas = tarefas.filter((tarefa) => {
    if (filtro === "concluidas") {
      return tarefa.concluida;
    }

    if (filtro === "pendentes") {
      return !tarefa.concluida;
    }

    return true;
  });

  if (tarefasFiltradas.length === 0) {
    const mensagens = {
      todas: "Nenhuma tarefa por aqui. Adicione a primeira acima.",
      pendentes: "Você não tem tarefas pendentes.",
      concluidas: "Ainda não há tarefas concluídas.",
    };

    return <p className="lista-vazia">{mensagens[filtro]}</p>;
  }

  return (
    <ul className="lista-tarefas">
      {tarefasFiltradas.map((tarefa) => (
        <Tarefa key={tarefa.id} tarefa={tarefa} />
      ))}
    </ul>
  );
}

export default ListaDeTarefas;
