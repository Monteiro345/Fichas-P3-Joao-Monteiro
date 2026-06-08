import { useState } from 'react'

function AlterarTexto() {
  const [mensagem, setMensagem] = useState('Clique no botão para alterar a mensagem')

  return (
    <div>
      <p>{mensagem}</p>
      <button onClick={() => setMensagem('Obrigado por clicares!')}>Alterar</button>
      <button onClick={() => setMensagem('Clique no botão para alterar a mensagem')}>Repor</button>
    </div>
  )
}

export default AlterarTexto
