import Mensagem from './Mensagem'
import AlterarTexto from './AlterarTexto'
import Contador from './Contador'
import Form from './Form'
import ListaTarefas from './ListaTarefas'

function App() {
  return (
    <div>
      <h2>Exercício 2</h2>
      <Mensagem nome="João" />
      <Mensagem nome="Maria" />
      <Mensagem nome="Carlos" />
      <hr />
      <h2>Exercício 3</h2>
      <AlterarTexto />
      <hr />
      <h2>Exercício 4</h2>
      <Contador />
      <hr />
      <h2>Exercício 5</h2>
      <Form />
      <hr />
      <h2>Exercício 6</h2>
      <ListaTarefas />
    </div>
  )
}

export default App
