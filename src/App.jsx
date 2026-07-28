import { useState } from 'react'

import Header from './components/header.jsx'
import DatosBasicos from './components/perfil.jsx'
import Cursos from './components/cursos.jsx'
import './App.css'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
    <div className="contenedor">
      < Header/>
      < DatosBasicos/>
      < Cursos/>
    </div>
    </>
  )
}

export default App
