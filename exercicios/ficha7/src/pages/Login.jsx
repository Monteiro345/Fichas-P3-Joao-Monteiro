import { useState } from 'react'
import { Form, FormGroup, Label, Input, Button } from 'reactstrap'

function Login() {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')

  const handleLogin = () => {
    if (!email || !password) {
      alert('Preenche todos os campos.')
      return
    }
    alert('Sessão iniciada com sucesso')
  }

  return (
    <div style={{ maxWidth: '400px' }}>
      <h2>Iniciar Sessão</h2>
      <Form>
        <FormGroup>
          <Label for="email">Email</Label>
          <Input id="email" type="email" value={email} onChange={e => setEmail(e.target.value)} />
        </FormGroup>
        <FormGroup>
          <Label for="pw">Palavra-passe</Label>
          <Input id="pw" type="password" value={password} onChange={e => setPassword(e.target.value)} />
        </FormGroup>
        <Button color="primary" onClick={handleLogin}>Entrar</Button>
      </Form>
    </div>
  )
}

export default Login
