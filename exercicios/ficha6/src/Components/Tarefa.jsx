function Tarefa({ texto, onRemover }) {
  return (
    <li>
      {texto}
      <button onClick={onRemover} style={{ marginLeft: '8px' }}>Remover</button>
    </li>
  )
}

export default Tarefa
