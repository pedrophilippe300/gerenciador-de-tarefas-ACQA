import { useState } from "react";
import ListaDeTarefas from "./components/ListaDeTarefas.jsx";
import { useTarefas } from "./context/TarefasContext.jsx";

const filtros = [
  { valor: "todas", rotulo: "Todas" },
  { valor: "pendentes", rotulo: "Pendentes" },
  { valor: "concluidas", rotulo: "Concluídas" },
];

// Componente principal: permite adicionar tarefas e escolher o filtro da lista.
function App() {
  const [nomeTarefa, setNomeTarefa] = useState("");
  const [filtro, setFiltro] = useState("todas");
  const { adicionarTarefa, tarefas } = useTarefas();

  function lidarComEnvio(evento) {
    evento.preventDefault();
    const nome = nomeTarefa.trim();

    if (!nome) {
      return;
    }

    adicionarTarefa(nome);
    setNomeTarefa("");
  }

  const quantidadePendentes = tarefas.filter(
    (tarefa) => !tarefa.concluida,
  ).length;

  return (
    <main className="pagina">
      <section className="painel" aria-labelledby="titulo-principal">
        <header className="cabecalho">
          <p className="sobretitulo">ORGANIZAÇÃO PESSOAL</p>
          <h1 id="titulo-principal">Minhas tarefas</h1>
          <p className="descricao">
            Um passo de cada vez. Organize o que precisa fazer.
          </p>
        </header>

        <form className="formulario-tarefa" onSubmit={lidarComEnvio}>
          <label className="rotulo-campo" htmlFor="nova-tarefa">
            Nova tarefa
          </label>
          <div className="linha-formulario">
            <input
              id="nova-tarefa"
              type="text"
              value={nomeTarefa}
              onChange={(evento) => setNomeTarefa(evento.target.value)}
              placeholder="Ex.: estudar React"
              maxLength={120}
            />
            <button className="botao-adicionar" type="submit">
              Adicionar
            </button>
          </div>
        </form>

        <div className="resumo-lista">
          <h2>Lista de tarefas</h2>
          <span>
            {quantidadePendentes}{" "}
            {quantidadePendentes === 1 ? "pendente" : "pendentes"}
          </span>
        </div>

        <nav className="filtros" aria-label="Filtrar tarefas">
          {filtros.map((opcao) => (
            <button
              key={opcao.valor}
              className={`botao-filtro${filtro === opcao.valor ? " ativo" : ""}`}
              type="button"
              aria-pressed={filtro === opcao.valor}
              onClick={() => setFiltro(opcao.valor)}
            >
              {opcao.rotulo}
            </button>
          ))}
        </nav>

        <ListaDeTarefas filtro={filtro} />
      </section>
      <footer className="rodape">Feito para manter suas ideias em movimento.</footer>
    </main>
  );
}

export default App;
