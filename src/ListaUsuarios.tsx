import { useEffect, useState } from 'react'

type Usuario = {
  id: number
  name: string
}

function ListaUsuarios() {
  const [usuarios, setUsuarios] = useState<Usuario[]>([])

  useEffect(() => {
    fetch('https://jsonplaceholder.typicode.com/users')
      .then((response) => response.json())
      .then((data) => setUsuarios(data))
      .catch((error) => console.error('Erro ao buscar usuários:', error))
  }, [])

  return (
    <div>
      <h2>Lista de Usuários</h2>
      <ul>
        {usuarios.map((usuario) => (
          <li key={usuario.id}>{usuario.name}</li>
        ))}
      </ul>
    </div>
  )
}

export default ListaUsuarios