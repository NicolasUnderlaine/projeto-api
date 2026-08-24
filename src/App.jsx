import { useState, useEffect } from 'react'
// Hooks: useState e useEffect

function App() {
  // carrega e guarda as tarefas
  const [tarefas, setTarefas] = useState([])
  const [carregando, setCarregando] = useState(true)
  // useEffect com fetch (requisição assincronas)
  useEffect(() => {
    fetch('https://jsonplaceholder.typicode.com/todos?_limit=10')
      .then((resposta) => resposta.json())
      .then((dados) => {
        setTarefas(dados);
        setCarregando(false);
      
      });
  }, []);


  return (
    <>
      <div>
        <div>
          <h2>Tarefas vindas da api</h2> 
          <p>Consumindo dados de JSONPlaceholder via fetch e useEffect</p>
          {carregando ? (
            <div>Carregando...</div>
          ) : (
            <ul>
              {tarefas.map((item) => (
                <li key={item.id}>{item.title}
                  {item.completed ? 'Concluída' : 'Pendente'}
                </li>
              ))}
            </ul>
          )}  
        </div>
      </div>
      
    </>
  )
}

export default App