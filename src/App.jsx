import { useState } from 'react'

import Header from './components/header.jsx'
import Footer from './components/footer.jsx'
import FormularioDatos from './components/FormulariosDatos.jsx'
import FormularioAcademico from './components/FormularioAcademico.jsx'
import FormularioExperiencia from './components/FormularioExperiencia.jsx'
import VistaPrevia from './components/VistaPrevia.jsx'
import './App.css'

function App() {

  const [paso, setPaso] = useState(1);

  const [persona, setpersona] = useState({
    foto: null,
    nombre: "",
    edad: "",
    ciudad: "",
    correo: "",
    programa: "",
    ficha: "",
    jornada: "Mañana",



    nivel: "",
    institucion: "",
    titulo: "",
    anio: "",
    cursos: [],



    experiencias: [],

  });
  console.log("Paso actual:", paso);

  return (
    <>
    <div className="contenedor">
      <header>
      {
        paso === 1 && (
        <FormularioDatos 
          persona={persona}
          setpersona={setpersona}
          siguiente={() => setPaso(2)}
        />
      ) 
      }

      {
        paso === 2 && (<FormularioAcademico 
          persona={persona}
          setpersona={setpersona}
          siguiente={() => setPaso(3)}
          anterior={() => setPaso(1)}
        /> 
      )
      }

      {
        paso === 3 && (<FormularioExperiencia 
          persona={persona}
          setpersona={setpersona}
          siguiente={() => setPaso(4)}
          anterior={() => setPaso(2)}
        />
      )
      }
      {
        paso === 4 && (<VistaPrevia 
          persona={persona}
          anterior={() => setPaso(3)}
        />
      )
      }

      
      </header>
    </div>
      <Footer />
    </>
  )
}

export default App
