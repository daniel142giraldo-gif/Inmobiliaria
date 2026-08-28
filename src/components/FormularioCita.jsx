import { useState } from 'react'

function FormularioCitas({citas, setcitas, setvista}) {
    const [nuevacita, setnuevacita] = useState({
            fecha: "",
            hora: "",
            mensaje: ""
    
        });
    
    const registrarCita = (e) => {
        e.preventDefault();
      
        if (nuevacita.fecha.trim() === "")
            {
                alert("Ingresar fecha de la cita")
      
                return; 
        }

        if (nuevacita.hora.trim() === "")
            {
                alert("Ingresar hora de la cita") 
        
                return; 
        }

        if (nuevacita.mensaje.trim() === "")
            {
                alert("Escibir el mensaje para agendar la cita") 
      
                return; 
        }

        const cita = {
            ...nuevacita,
            id: Date.now(),
            estado: "Pendiente"
        };

        setcitas([
            ...citas,
            cita
        ])
    
        setvista("inicio");
    }

    return(
        <>
        <section>
            <div className="Formulario">
                <h2>Registro de cita</h2>
                <form onSubmit={registrarCita}>
                    <div className="">
                        <div className="grupo">
                            <label>Fecha de la cita</label>
                            <input id="fecha" type="date" placeholder="Ingrese la fecha de la cita" 
                            value={nuevacita.fecha}
                            onChange={(e) => setnuevacita({
                                ...nuevacita,
                                fecha: e.target.value})} />
                        </div>
                        <div className="grupo">
                            <label>Hora de la cita</label>
                            <input id="hora" type="time" placeholder="Ingrese la hora de la cita" 
                            value={nuevacita.hora}
                            onChange={(e) => setnuevacita({
                                ...nuevacita,
                                hora: e.target.value})} />
                        </div>
                        <div className="grupo">
                            <label>Mensaje</label>
                            <input id="mensaje" type="text" placeholder="Ingrese el mensaje" 
                            value={nuevacita.mensaje}
                            onChange={(e) => setnuevacita({
                                ...nuevacita,
                                mensaje: e.target.value})} />
                        </div>
                    </div>

                    <button className='boton' type="submit">
                        Solicitar cita
                    </button>
                </form>


            </div>
        </section>
        </>
    )
}

export default FormularioCitas;