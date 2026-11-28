import { useTarefas } from "../context/TarefasContext.jsx";

// Exibe uma tarefa e permite alternar seu status de conclusão.
function Tarefa({ tarefa }) {
  const { alternarConclusao } = useTarefas();

  return (
    <li className={`item-tarefa${tarefa.concluida ? " concluida" : ""}`}>
      <label className="controle-tarefa">
        <input
          type="checkbox"
          checked={tarefa.concluida}
          onChange={() => alternarConclusao(tarefa.id)}
        />
        <span className="texto-tarefa">{tarefa.nome}</span>
      </label>
      <span className="estado-tarefa">
        {tarefa.concluida ? "Concluída" : "Pendente"}
      </span>
    </li>
  );
}

export default Tarefa;
