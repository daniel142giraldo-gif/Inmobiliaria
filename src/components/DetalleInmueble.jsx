function DetalleInmueble({ setvista, inmueble }) {

    const Volver = (e) => {
    e.preventDefault();
    if (setvista) {
        setvista("inmuebles");
        };
    }

    if (!inmueble) {
        return (
            <>
                <h2>No se ha seleccionado ningun inmueble</h2>

            </>
        );
    }
    return (

        <>

            <h2>Detalle inmueble</h2>

            <div className="detalle-inmueble">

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

            </div>
            <div>
                <button type="button" onClick={Volver}>
                    Volver a inmuebles
                </button>
            </div>
        </>
        
    );
}

export default DetalleInmueble;