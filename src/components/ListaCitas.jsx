function ListaCitas({ citas, setcitas, setvista}) {

    const EstadoCita = (idCita, nuevoEstado) => {

        setcitas((citasActuales) =>
            citasActuales.map((cita) =>
                cita.id === idCita
                ? { ...cita, estado: nuevoEstado } : cita
            )
        );

    }; 

    const VistaPrevia = (e) => {

        e.preventDefault();

        if (setvista) {
            setvista("inicio");
        }

    };

    return (
        <>
        <div>
            <h2>Citas solicitadas</h2>
            {citas.map((cita) => (
                <div
                    key={cita.id}
                    className="tarjetaCita"
                >
                    <div className="listaCitas">
                        <p>
                            Fecha: {cita.fecha}
                        </p>
                        <p>
                            Hora: {cita.hora}
                        </p>
                        <p>
                            Mensaje: {cita.mensaje}
                        </p> 
                        <p>
                            Estado: {cita.estado}
                        </p> 
                    </div>
                    <div className="botones">
                        <button
                            type="button"
                        onClick={() => EstadoCita(cita.id, "Cita aceptada")}
                        >
                            Aceptar
                        </button>
                        <button
                            type="button"
                            onClick={() => EstadoCita(cita.id, "Cita en espera")}
                        >
                            Pendiente
                        </button>
                        <button
                            type="button"
                            onClick={() => EstadoCita(cita.id, "Cita rechazada")}
                        >
                            Rechazar
                        </button>
                    </div>
                </div>
            ))}
        </div>

        <div className="botones">
            <button type="button" onClick={VistaPrevia}>
                Vista previa
            </button>
        </div>
        </>
    );
}

export default ListaCitas;