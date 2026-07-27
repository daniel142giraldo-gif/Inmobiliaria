import { useState } from 'react'

import foto from './assets/Foto.png'
import Header from './components/header.jsx'
import Perfil from './components/perfil.jsx'
import './App.css'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
    <div class="contenedor">

    </div>
      <div>
        <div class="Encabezado">
          <div class="seccion1">
            <ul class="Lista">
              <li>Daniel Alejandro Escobar Giraldo</li>
              <li>Análisis y desarrollo de software</li>
              <li>HOJA DE VIDA APRENDIZ</li>
            </ul>
          </div>
        </div>
        
        <div class="Cuadros">
          <div>
            <h3>Tecnologias que conozco</h3>
            <ol>
              <li>HTML</li>
              <li>CSS</li>
              <li>JavaScript</li>
              <li>Python</li>
              <li>PHP</li>
              <li>MySql</li>
              <li>MongoDB</li>
            </ol>
          </div>
          <div>
            <h3>Cursos realizados</h3>
            <ol>
              <li>Excel</li>
            </ol>
          </div>
        </div>
        <div class="Objetivo">
          <div class="Parrafo">
            <p>Quiero aprender React porque es una tecnología muy utilizada para desarrollar aplicaciones 
              web modernas. Además, me permitirá mejorar mis habilidades como desarrollador y crear 
              proyectos más dinámicos y profesionales.</p>
          </div>
          <div class="Parrafo">
            <p>Me gustaría utilizar React en proyectos como sistemas de gestión, plataformas inmobiliarias, 
              tiendas virtuales y aplicaciones web interactivas. Es una buena opción para desarrollar 
              aplicaciones modernas, rápidas y con una excelente experiencia para los usuarios.</p>
          </div>
        </div>
  
      </div>
    </>
  )
}

export default App
