import { Table } from 'reactstrap'

function TableView({ dados }) {
  if (!dados || dados.length === 0) return <p>Sem dados para mostrar.</p>

  const colunas = Object.keys(dados[0])

  return (
    <Table striped bordered hover responsive>
      <thead>
        <tr>{colunas.map(c => <th key={c}>{c}</th>)}</tr>
      </thead>
      <tbody>
        {dados.map((item, i) => (
          <tr key={i}>{colunas.map(c => <td key={c}>{String(item[c])}</td>)}</tr>
        ))}
      </tbody>
    </Table>
  )
}

export default TableView
