import { useState } from 'react'

function Form() {
  const [form, setForm] = useState({
    primeiroNome: '',
    ultimoNome: '',
    idade: '',
    email: '',
    tipo: 'informacao',
    termos: false,
  })

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target
    setForm({ ...form, [name]: type === 'checkbox' ? checked : value })
  }

  const handleSubmit = () => {
    const { primeiroNome, ultimoNome, idade, email, termos } = form
    if (!primeiroNome || !ultimoNome || !idade || !email || !termos) {
      alert('Por favor, preencha todos os campos.')
      return
    }
    alert('Formulário submetido com sucesso')
  }

  const handleClear = () => {
    setForm({ primeiroNome: '', ultimoNome: '', idade: '', email: '', tipo: 'informacao', termos: false })
  }

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '8px', maxWidth: '360px' }}>
      <input name="primeiroNome" placeholder="Primeiro nome" value={form.primeiroNome} onChange={handleChange} />
      <input name="ultimoNome" placeholder="Último nome" value={form.ultimoNome} onChange={handleChange} />
      <input name="idade" placeholder="Idade" value={form.idade} onChange={handleChange} />
      <input name="email" placeholder="Email" value={form.email} onChange={handleChange} />
      <select name="tipo" value={form.tipo} onChange={handleChange}>
        <option value="informacao">Informação</option>
        <option value="reclamacao">Reclamação</option>
        <option value="recomendacao">Recomendação</option>
      </select>
      <label>
        <input type="checkbox" name="termos" checked={form.termos} onChange={handleChange} />
        {' '}Li e concordo com os termos de uso e política de privacidade.
      </label>
      <button onClick={handleSubmit}>Submeter</button>
      <button onClick={handleClear}>Limpar</button>
    </div>
  )
}

export default Form
