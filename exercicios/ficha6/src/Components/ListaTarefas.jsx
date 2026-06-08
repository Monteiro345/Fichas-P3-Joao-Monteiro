import { useState } from 'react'
import Tarefa from './Tarefa'

function ListaTarefas() {
  const [tarefas, setTarefas] = useState([])
  const [novaTarefa, setNovaTarefa] = useState('')

  const adicionarTarefa = () => {
    if (novaTarefa.trim()) {
      setTarefas([...tarefas, novaTarefa])
      setNovaTarefa('')
    }
  }

  const removerTarefa = (index) => {
    setTarefas(tarefas.filter((_, i) => i !== index))
  }

  return (
    <div>
      <input value={novaTarefa} onChange={(e) => setNovaTarefa(e.target.value)} placeholder="Nova tarefa" />
      <button onClick={adicionarTarefa}>Adicionar</button>
      <ul>
        {tarefas.map((t, i) => (
          <Tarefa key={i} texto={t} onRemover={() => removerTarefa(i)} />
        ))}
      </ul>
    </div>
  )
}

export default ListaTarefas
