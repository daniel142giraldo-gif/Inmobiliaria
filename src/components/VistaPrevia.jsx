function VistaPrevia({usuario, setusuario, setvista, citas}) {

    const RegistrarInmueble = (e) => {
        e.preventDefault();
        if (setvista) {
            setvista("registrarInmueble");
            };
        }

        const VerInmuebles = (e) => {
        e.preventDefault();
        if (setvista) {
            setvista("inmuebles");
            };
        }

    const VerCitas = (e) => {
    e.preventDefault();
    if (setvista) {
        setvista("citas");
        };
    }

    const citasAceptadas = citas.filter(
        (cita) => cita.estado === "Cita aceptada"
    );

    const CerrarSesion = () => {
    
        setusuario(null);
        setvista("login");
    
    };
    
    
        if(usuario.rol === "Cliente") {
        return (
            <>
            <div className="panel">

                <h1>Tu inmueble en casa</h1>
    
                <h2>Panel del Cliente</h2>
    
                <p>Bienvenido, {usuario.nombre}</p>
    
                <p>Aqui podras consultar inmuebles y solicitar citas</p>
    
            </div>
            <div className='botones'>
                <button type="button" onClick={VerInmuebles}>
                    Ver inmuebles
                </button>
            </div>

            <button className='boton' onClick={CerrarSesion}>
                Cerrar sesion
            </button>

            </>
        );
    }

    if(usuario.rol === "Inmobiliaria") {
        return (
            <>
            <div className="panel">
                <h1>Tu inmueble en casa</h1>
    
                <h2>Panel Inmobiliaria</h2>
    
                <p>Bienvenido, {usuario.nombre}</p>
    
                <p>Aqui podras consultar inmuebles y ver las solicitudes de citas</p>
    
                <button className='boton' onClick={CerrarSesion}>
                    Cerrar sesion
                </button>
                <button className='boton' type="button" onClick={RegistrarInmueble}>
                    Registrar inmueble
                </button>
                <button className='boton' type="button" onClick={VerInmuebles}>
                    Ver inmuebles
                </button>
            </div>
            <div>
                <h2>Citas aceptadas</h2>
    
                {citasAceptadas.length > 0 ? (
    
                    <div className="tarjetasInmuebles">
    
                        {citasAceptadas.map((cita) => (
    
                            <div
                                key={cita.id}
                                className="tarjetaInmueble"
                            >
    
                                <div className="informacionBasica">
    
                                    <h3>Cita del dia {cita.fecha}</h3>
    
                                    <p>
                                        Fecha: {cita.fecha}
                                    </p>
    
                                    <p>
                                        Hora: {cita.hora}
                                    </p>
    
                                    <p>
                                        Mensaje: {cita.mensaje}
                                    </p>
    
                                </div>
    
    
                            </div>
    
                        ))}
    
                    </div>
    
                ) : (
    
                    <p>
                        No hay citas registradas.
                    </p>
    
                )}
    
            </div>

            <div className='botones'>
                <button
                    type="button"
                    onClick={VerCitas}
                >
                    Ver citas
                </button>
            </div>

            
            </>
        );
    }
}

export default VistaPrevia;
            /*<div>
                <h2>Citas solicitadas</h2>

                {citas.map((cita,indice) => (
                    <div
                        key={cita.indice}
                        className="tarjetaInmueble"
                    >
                        <div className="informacionBasica">

                            <p>
                                Fecha: {cita.fecha}
                            </p>

                            <p>
                                Hora: {cita.hora}
                            </p>

                            <p>
                                Mensaje: {cita.mensaje}
                            </p> 

                        </div>
                        <div>
                            <button
                                type="button"
                                onClick={() => DetalleInmueble(indice)}
                            >
                                Aceptar
                            </button>
                            <button
                                type="button"
                                onClick={() => DetalleInmueble(indice)}
                            >
                                Pendiente
                            </button>
                            <button
                                type="button"
                                onClick={() => DetalleInmueble(indice)}
                            >
                                Rechazar
                            </button>
                        </div>
                    </div>
                ))}
            </div>*/