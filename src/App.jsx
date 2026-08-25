import { useState, useEffect } from 'react'
import 'bootstrap/dist/css/bootstrap.min.css'
import './App.css'

function App() {
  const [tarefas, setTarefas] = useState([])
  const [carregando, setCarregando] = useState(true)

  useEffect(() => {
    fetch('https://jsonplaceholder.typicode.com/todos?_limit=10')
      .then((resposta) => resposta.json())
      .then((dados) => {
        setTarefas(dados)
        setCarregando(false)
      })
  }, [])

  const concluidas = tarefas.filter((item) => item.completed).length

  return (
    <main className="min-vh-100 bg-dark text-light py-5">
      <div className="container" style={{ maxWidth: '850px' }}>

        {/* Cabeçalho */}
        <header className="d-flex justify-content-between align-items-end mb-4">
          <div>
            <small className="text-uppercase text-primary fw-bold">
              Task Manager
            </small>

            <h1 className="fw-bold mt-2 mb-2">
              Minhas tarefas
            </h1>

            <p className="text-secondary mb-0">
              Tarefas carregadas da API JSONPlaceholder.
            </p>
          </div>

          <div className="card bg-black border-secondary text-center px-3 py-2">
            <strong className="fs-4 text-primary">
              {concluidas}
            </strong>

            <small className="text-secondary">
              de {tarefas.length} concluídas
            </small>
          </div>
        </header>

        <hr className="border-secondary mb-4" />

        {/* Loading */}
        {carregando ? (
          <div className="text-center py-5">
            <div
              className="spinner-border text-primary mb-3"
              role="status"
            />

            <p className="text-secondary">
              Carregando tarefas...
            </p>
          </div>
        ) : (

          /* Lista */
          <div className="d-flex flex-column gap-2">
            {tarefas.map((item) => (
              <div
                key={item.id}
                className="card tarefa-card bg-black border-secondary"
              >
                <div className="card-body d-flex align-items-center gap-3">

                  {/* Ícone */}
                  <div
                    className={`status-icon ${
                      item.completed
                        ? 'bg-primary text-dark'
                        : 'border border-secondary'
                    }`}
                  >
                    {item.completed && '✓'}
                  </div>

                  {/* Informações */}
                  <div className="flex-grow-1">
                    <small className="text-secondary">
                      TASK-{String(item.id).padStart(2, '0')}
                    </small>

                    <h6
                      className={`mb-0 mt-1 text-capitalize ${
                        item.completed
                          ? 'text-secondary text-decoration-line-through'
                          : 'text-light'
                      }`}
                    >
                      {item.title}
                    </h6>
                  </div>

                  {/* Badge */}
                  <span
                    className={`badge ${
                      item.completed
                        ? 'bg-primary-subtle text-primary'
                        : 'bg-secondary'
                    }`}
                  >
                    {item.completed ? 'Concluída' : 'Pendente'}
                  </span>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Rodapé */}
        {!carregando && (
          <footer className="text-center mt-4">
            <small className="text-secondary">
              JSONPlaceholder • {tarefas.length} tarefas carregadas
            </small>
          </footer>
        )}
      </div>
    </main>
  )
}

export default App
