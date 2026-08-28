import { useState } from 'react'

function ListaInmueble({ usuario, inmuebles, setvista, setinmuebleseleccionado, setinmuebles }) {

    const [inmuebleEditar, setinmuebleEditar] = useState(null);

    const [filtrosAbiertos, setFiltrosAbiertos] = useState(false);

    const [ciudadFiltro, setciudadFiltro] = useState("");
    const [operacionFiltro, setoperacionFiltro] = useState("");
    const [tipoFiltro, settipoFiltro] = useState("");
    const [precioFiltro, setprecioFiltro] = useState("");

    const inmueblesFiltrados = inmuebles.filter((inmueble) => {
        return (
            (ciudadFiltro === "" || inmueble.ciudad === ciudadFiltro) &&
            (operacionFiltro === "" || inmueble.operacion === operacionFiltro) &&
            (tipoFiltro === "" || inmueble.tipo === tipoFiltro) &&
            (precioFiltro === "" || Number(inmueble.precio) <= Number(precioFiltro))
        );
    });
    
    const operaciones = [
        ...new Set(
            inmuebles.map((inmueble) => inmueble.operacion)
        )
    ];
    
    const tipos = [
        ...new Set(
            inmuebles.map((inmueble) => inmueble.tipo)
        )
    ];
    
    const DetalleInmueble = (inmueble) => {

        setinmuebleseleccionado(inmueble);
        setvista("detalle");

    };

    const RegistrarInmueble = (e) => {

        e.preventDefault();

        if (setvista) {
            setvista("registrarInmueble");
        }

    };

        const EditarInmueble = (inmueble) => {
        setinmuebleEditar(inmueble);
    };

    const EliminarInmueble = (indice) => {

        const inmueblesActualizados = inmuebles.filter(
            (_, i) => i !== indice
        );

        setinmuebles(inmueblesActualizados);

    };

    const GuardarCambios = () => {

        setinmuebles(
            inmuebles.map((inmueble) =>
                inmueble.codigo === inmuebleEditar.codigo
                    ? inmuebleEditar
                    : inmueble
            )
        );
    
        setinmuebleEditar(null);
    };

    const VistaPrevia = (e) => {

        e.preventDefault();

        if (setvista) {
            setvista("inicio");
        }

    };

    const SolicitarCita = (e) => {

        e.preventDefault();

        if (setvista) {
            setvista("solicitarCita");
        }

    };

    const LimpiarFiltros = () => {

        setciudadFiltro("");
        setoperacionFiltro("");
        settipoFiltro("");
        setprecioFiltro("");

    };

    if(usuario.rol === "Inmobiliaria") {
        return (
            <>
                <h2>Inmuebles registrados</h2>
    
                {inmuebles.length > 0 ? (
    
                    <div className="tarjetasInmuebles">
    
                        {inmuebles.map((inmueble, indice) => (
    
                            <div
                                key={inmueble.codigo}
                                className="tarjetaInmueble"
                            >
    
                                <div className="informacionBasica">
    
                                    <h3>Información básica</h3>
    
                                    <p>
                                        Foto: {inmueble.foto}
                                    </p>
    
                                    <p>
                                        Código: {inmueble.codigo}
                                    </p>
    
                                    <p>
                                        Tipo: {inmueble.tipo}
                                    </p>
    
                                    <p>
                                        Dirección: {inmueble.direccion}
                                    </p>
    
                                    <p>
                                        Ciudad: {inmueble.ciudad}
                                    </p>
    
                                    <p>
                                        Barrio: {inmueble.barrio}
                                    </p>
    
                                </div>
    
    
                                <div className="informacionComercial">
    
                                    <h3>Información comercial</h3>
    
                                    <p>
                                        Operación: {inmueble.operacion}
                                    </p>
    
                                    <p>
                                        Precio: {inmueble.precio}
                                    </p>
    
                                    <p>
                                        Estado: {inmueble.estado}
                                    </p>
    
                                </div>
    
    
                                <div className="caracteristicas">
    
                                    <h3>Características</h3>
    
                                    <p>
                                        Área: {inmueble.area}
                                    </p>
    
                                    <p>
                                        Habitaciones: {inmueble.habitaciones}
                                    </p>
    
                                    <p>
                                        Baños: {inmueble.baño}
                                    </p>
    
                                    <p>
                                        Garajes: {inmueble.garajes}
                                    </p>
    
                                </div>
    
    
                                <div className="descripcion">
    
                                    <h3>Descripción</h3>
    
                                    <p>
                                        {inmueble.descripcion}
                                    </p>
    
                                </div>
    
    
                                <div className='botones'>
    
                                    <button
                                        type="button"
                                        onClick={() => DetalleInmueble(inmueble)}
                                    >
                                        Ver detalle
                                    </button>
    
                                </div>

                                <div className='botones'>
                                    <button
                                        type="button"
                                        onClick={() => EditarInmueble(inmueble)}
                                    >
                                        Editar inmueble
                                    </button>
                                </div>
    
    
                                <div className='botones'>
    
                                    <button
                                        type="button"
                                        onClick={() => EliminarInmueble(indice)}
                                    >
                                        Eliminar inmueble
                                    </button>
    
                                </div>
    
                            </div>
    
                        ))}
    
                    </div>
    
                ) : (
    
                    <p>
                        No se han registrado inmuebles.
                    </p>
    
                )}
    
    
                <div className='botones'>
    
                    <button
                        type="button"
                        onClick={RegistrarInmueble}
                    >
                        Registrar inmueble
                    </button>
    
                </div>
    
    
                <div className='botones'>
    
                    <button
                        type="button"
                        onClick={VistaPrevia}
                    >
                        Vista previa
                    </button>
    
                </div>

                {inmuebleEditar && (
                    <div className="modal-overlay">
                
                        <div className="modal">
                
                            <h2>Editar inmueble</h2>
                
                            <label>Tipo</label>
                            <select
                                type="text"
                                value={inmuebleEditar.tipo}
                                onChange={(e) =>
                                    setinmuebleEditar({
                                        ...inmuebleEditar,
                                        tipo: e.target.value
                                    })
                                }
                            >
                                <option value="">Seleccione un tipo</option>
                                <option value="Casa">Casa</option>
                                <option value="Apartamento">Apartamento</option>
                            </select>
                
                            <label>Dirección</label>
                            <input
                                type="text"
                                value={inmuebleEditar.direccion}
                                onChange={(e) =>
                                    setinmuebleEditar({
                                        ...inmuebleEditar,
                                        direccion: e.target.value
                                    })
                                }
                            />
                
                            <label>Ciudad</label>
                            <input
                                type="text"
                                value={inmuebleEditar.ciudad}
                                onChange={(e) =>
                                    setinmuebleEditar({
                                        ...inmuebleEditar,
                                        ciudad: e.target.value
                                    })
                                }
                            />
                
                            <label>Barrio</label>
                            <input
                                type="text"
                                value={inmuebleEditar.barrio}
                                onChange={(e) =>
                                    setinmuebleEditar({
                                        ...inmuebleEditar,
                                        barrio: e.target.value
                                    })
                                }
                            />
                
                            <label>Precio</label>
                            <input
                                type="number"
                                value={inmuebleEditar.precio}
                                onChange={(e) =>
                                    setinmuebleEditar({
                                        ...inmuebleEditar,
                                        precio: e.target.value
                                    })
                                }
                            />
                
                            <label>Estado</label>
                            <input
                                type="text"
                                value={inmuebleEditar.estado}
                                onChange={(e) =>
                                    setinmuebleEditar({
                                        ...inmuebleEditar,
                                        estado: e.target.value
                                    })
                                }
                            />
                
                            <button
                                className='boton'
                                type="button"
                                onClick={GuardarCambios}
                            >
                                Guardar cambios
                            </button>
                
                            <button
                                className='boton'
                                type="button"
                                onClick={() => setinmuebleEditar(null)}
                            >
                                Cancelar
                            </button>
                
                        </div>
                
                    </div>
                )}
    
            </>
        );
    }

    if(usuario.rol === "Cliente") {
        return (
            <>

                <h2>Inmuebles registrados</h2>

                <button
                    className='boton'
                    type="button"
                    onClick={() => setFiltrosAbiertos(true)}
                >
                    Filtros
                </button>

                {filtrosAbiertos && (

                    <div className="modal-overlay">
                
                        <div className="modal-filtros">
        
                        <h2>Filtrar inmuebles</h2>

                        <button
                            className='boton'
                            type="button"
                            onClick={() => setFiltrosAbiertos(false)}
                        >
                            X
                        </button>
                        <div className="grupoFiltro">
    
                                <label>
                                    Ciudad
                                </label>
    
                                <input
                                    type='text'
                                    placeholder='Ingrese la ciudad'
                                    value={ciudadFiltro}
                                    onChange={(e) =>
                                        setciudadFiltro(e.target.value)
                                    }
                                />
    
                            </div>
    
                            <div className="grupoFiltro">
    
                                <label>
                                    Tipo de operación
                                </label>
    
                                <select
                                    className='select'
                                    value={operacionFiltro}
                                    onChange={(e) =>
                                        setoperacionFiltro(e.target.value)
                                    }
                                >
    
                                    <option value="">
                                        Todas las operaciones
                                    </option>
    
                                    {operaciones.map((operacion, indice) => (
    
                                        <option
                                            key={indice}
                                            value={operacion}
                                        >
                                            {operacion}
                                        </option>
    
                                    ))}
    
                                </select>
    
                            </div>
    
                            <div className="grupoFiltro">
    
                                <label>
                                    Tipo de inmueble
                                </label>
    
                                <select
                                    className='select'
                                    value={tipoFiltro}
                                    onChange={(e) =>
                                        settipoFiltro(e.target.value)
                                    }
                                >
    
                                    <option value="">
                                        Todos los tipos
                                    </option>
    
                                    {tipos.map((tipo, indice) => (
    
                                        <option
                                            key={indice}
                                            value={tipo}
                                        >
                                            {tipo}
                                        </option>
    
                                    ))}
    
                                </select>
    
                            </div>
    
                            <div className="grupoFiltro">
    
                                <label>
                                    Precio maximo del inmueble
                                </label>
    
                                <input
                                    type="number"
                                    placeholder="300000000"
                                    value={precioFiltro}
                                    onChange={(e) =>
                                        setprecioFiltro(e.target.value)
                                    }
                                />
    
                            </div>
    
                            <div className="botones">
    
                                <button
                                    type="button"
                                    onClick={LimpiarFiltros}
                                >
                                    Limpiar filtros
                                </button>
    
    
                                <button
                                    type="button"
                                    onClick={() =>
                                        setFiltrosAbiertos(false)
                                    }
                                >
                                    Aplicar filtros
                                </button>
    
                            </div>
                        </div>
                
                    </div>
                
                )}
    
                {inmueblesFiltrados.length > 0 ? (
    
                    <div className="tarjetasInmuebles">
    
                        {inmueblesFiltrados.map((inmueble) => (
    
                            <div
                                key={inmueble.codigo}
                                className="tarjetaInmueble"
                            >
    
                                <div className="informacionBasica">
    
                                    <h3>Información básica</h3>
    
                                    <p>
                                        Foto: {inmueble.foto}
                                    </p>
    
                                    <p>
                                        Código: {inmueble.codigo}
                                    </p>
    
                                    <p>
                                        Tipo: {inmueble.tipo}
                                    </p>
    
                                    <p>
                                        Dirección: {inmueble.direccion}
                                    </p>
    
                                    <p>
                                        Ciudad: {inmueble.ciudad}
                                    </p>
    
                                    <p>
                                        Barrio: {inmueble.barrio}
                                    </p>
    
                                </div>
    
    
                                <div className="informacionComercial">
    
                                    <h3>Información comercial</h3>
    
                                    <p>
                                        Operación: {inmueble.operacion}
                                    </p>
    
                                    <p>
                                        Precio: {inmueble.precio}
                                    </p>
    
                                    <p>
                                        Estado: {inmueble.estado}
                                    </p>
    
                                </div>
    
    
                                <div className="caracteristicas">
    
                                    <h3>Características</h3>
    
                                    <p>
                                        Área: {inmueble.area}
                                    </p>
    
                                    <p>
                                        Habitaciones: {inmueble.habitaciones}
                                    </p>
    
                                    <p>
                                        Baños: {inmueble.baño}
                                    </p>
    
                                    <p>
                                        Garajes: {inmueble.garajes}
                                    </p>
    
                                </div>
    
    
                                <div className="descripcion">
    
                                    <h3>Descripción</h3>
    
                                    <p>
                                        {inmueble.descripcion}
                                    </p>
    
                                </div>
    
    
                                <div className='botones'>
    
                                    <button
                                        type="button"
                                        onClick={() => DetalleInmueble(inmueble)}
                                    >
                                        Ver detalle
                                    </button>

                                    <div>
    
                                    <button
                                        type="button"
                                        onClick={SolicitarCita}
                                    >
                                        Solicitar cita
                                    </button>
    
                                </div>
    
                                </div>

    
                            </div>
    
                        ))}
    
                    </div>
    
                ) : (
    
                    <p>
                        No se han registrado inmuebles.
                    </p>
    
                )}
    
    
    
                <div className='botones'>
    
                    <button
                        type="button"
                        onClick={VistaPrevia}
                    >
                        Vista previa
                    </button>
    
                </div>
    
            </>
        );
    }
}

export default ListaInmueble;