import { useState } from 'react'

import Header from './components/header.jsx'
import Footer from './components/footer.jsx'
import RegistroUsuario from './components/RegistroUsuario.jsx'
import Login from './components/Login.jsx'
import FormulariosInmueble from './components/FormulariosInmueble.jsx'
import ListaInmueble from './components/ListaInmueble.jsx'
import DetalleInmueble from './components/DetalleInmueble.jsx'
import FormularioCita from './components/FormularioCita.jsx'
import ListaCitas from './components/ListaCitas.jsx'
import VistaPrevia from './components/VistaPrevia.jsx'
import TarjetaInmueble from './components/TarjetaInmueble.jsx'
import './App.css'

function App() {

    const [usuario, setusuario] = useState(null);
    const [usuarios, setusuarios] = useState([]);
    const [inmuebles, setinmuebles] = useState([]);
    const [inmuebleseleccionado, setinmuebleseleccionado] = useState(null);
    const [estado, setestado] = useState(null);
    const [citas, setcitas] = useState([]);
    const [vista, setvista] = useState("login");

    let contenido;

    if (vista === "login") {
        contenido = (
            <Login
                usuarios={usuarios}
                setusuario={setusuario}
                setvista={setvista}
            />
        );
    }

    else if (vista === "registro") {
        contenido = (
            <RegistroUsuario
                usuarios={usuarios}
                setusuarios={setusuarios}
                setvista={setvista}
            />
        );
    }

    else if (vista === "inicio") {
        contenido = (
            <VistaPrevia
                usuario={usuario}
                setusuario={setusuario}
                setvista={setvista}
                citas={citas}
            />
        );
    }

    else if (vista === "registrarInmueble") {
        contenido = (
            <FormulariosInmueble
                usuario={usuario}
                inmuebles={inmuebles}
                setinmuebles={setinmuebles}
                setvista={setvista}
            />
        );
    }

    else if (vista === "inmuebles") {
        contenido = (
            <ListaInmueble
                usuario={usuario}
                inmuebles={inmuebles}
                setvista={setvista}
                setinmuebleseleccionado={setinmuebleseleccionado}
                setinmuebles={setinmuebles}
                estado={estado}
                setestado={setestado}
            />
        );
    }

    else if (vista === "detalle") {
        contenido = (
            <DetalleInmueble
                setvista={setvista}
                inmueble={inmuebleseleccionado}
            />
        );
    }

    else if (vista === "solicitarCita") {
        contenido = (
            <FormularioCita
                usuario={usuario}
                citas={citas}
                setcitas={setcitas}
                setvista={setvista}
            />
        );
    }

    else if (vista === "citas") {
        contenido = (
            <ListaCitas
                usuario={usuario}
                citas={citas}
                setcitas={setcitas}
                setvista={setvista}
            />
        );
    }

    else if (vista === "tarjeta") {
        contenido = (
            <TarjetaInmueble
                usuario={usuario}
                citas={citas}
                setvista={setvista}
            />
        );
    }
  
    return (
        <>
            <Header
                usuario={usuario}
                setvista={setvista}
            />

            <main>
                {contenido}
            </main>

            <Footer />
        </>
    );
}    
    
export default App
