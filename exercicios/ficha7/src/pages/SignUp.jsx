import { useState } from 'react'
import { Form, FormGroup, Label, Input, Button } from 'reactstrap'

function SignUp() {
  const [form, setForm] = useState({ nome: '', email: '', password: '' })

  const change = e => setForm({ ...form, [e.target.name]: e.target.value })

  const handleRegister = () => {
    if (!form.nome || !form.email || !form.password) {
      alert('Preenche todos os campos.')
      return
    }
    alert('Conta criada com sucesso')
  }

  return (
    <div style={{ maxWidth: '400px' }}>
      <h2>Criar Conta</h2>
      <Form>
        <FormGroup>
          <Label>Nome</Label>
          <Input name="nome" value={form.nome} onChange={change} />
        </FormGroup>
        <FormGroup>
          <Label>Email</Label>
          <Input name="email" type="email" value={form.email} onChange={change} />
        </FormGroup>
        <FormGroup>
          <Label>Palavra-passe</Label>
          <Input name="password" type="password" value={form.password} onChange={change} />
        </FormGroup>
        <Button color="success" onClick={handleRegister}>Registar</Button>
      </Form>
    </div>
  )
}

export default SignUp
