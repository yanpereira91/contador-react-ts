import { useState } from 'react'
import './App.css'

function App() {
  // Hook useState com tipagem explícita de número
  const [contador, setContador] = useState<number>(0);

  return (
    <div className="container">
      <h1>Bem-vindo ao meu Contador!</h1>
      
      <div className="card">
        <p>O valor atual é: <strong>{contador}</strong></p>
        
        {/* Botão que aumenta o contador */}
        <button 
          className="botao-incrementar"
          onClick={() => setContador(contador + 1)}
        >
          Aumentar Número
        </button>
      </div>
    </div>
  )
}

export default App
