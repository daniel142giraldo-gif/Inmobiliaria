import { useState } from "react";

function FormularioDatos({ siguiente, persona, setpersona }) {
    

    const continuar = (e) => {
        e.preventDefault();
        alert("Formulario enviado correctamente");
        if (siguiente) {
            siguiente();
        }
    };
    
    return(
        <>
        <section>
            <div className="Formulario">
                <h2>Registro de aprendices</h2>
                <form onSubmit={continuar}>
                    <div className="grupo">
                        <label>Fotografia</label>
                        <input type="file" accept="image/*" 
                        onChange={(e) => setFoto(e.target.files[0])} />
                    </div>
                    <div className="grupo">
                        <label>Nombre completo</label>
                        <input type="text" placeholder="Ingrese su nombre completo" 
                        value={persona.nombre}
                        onChange={(e) => setpersona({...persona, nombre: e.target.value})} />
                    </div>
                    <div className="grupo">
                        <label>Edad</label>
                        <input type="number" placeholder="Ingrese su edad" 
                        value={persona.edad}
                        onChange={(e) => setpersona({...persona, edad: e.target.value})} />
                    </div>
                    <div className="grupo">
                        <label>Ciudad</label>
                        <input type="text" placeholder="Ingrese su ciudad" 
                        value={persona.ciudad}
                        onChange={(e) => setpersona({...persona, ciudad: e.target.value})} />
                    </div>
                    <div className="grupo">
                        <label>Programa de formacion</label>
                        <input type="text" placeholder="Ingrese su programa" 
                        value={persona.programa}
                        onChange={(e) => setpersona({...persona, programa: e.target.value})} />
                    </div>
                    <div className="grupo">
                        <label>Correo electrónico</label>
                        <input type="email" placeholder="Ingrese su correo electrónico" 
                        value={persona.correo}
                        onChange={(e) => setpersona({...persona, correo: e.target.value})} />
                    </div>
                    
                    <div className="grupo">
                        <label>Numero de Ficha</label>
                        <input type="number" placeholder="Ingrese su ficha" 
                        value={persona.ficha}
                        onChange={(e) => setpersona({...persona, ficha: e.target.value})} />
                    </div>
                    <div className="grupo">
                        <label>Jornada</label>
                        <select value={persona.jornada} onChange={(e) => setpersona({...persona, jornada: e.target.value})}>
                            <option value="Mañana">Mañana</option>
                            <option value="Tarde">Tarde</option>
                            <option value="Noche">Noche</option>
                            <option value="Mixta">Mixta</option>
                        </select>
                    </div>
                    <div className="grupo">
                        <button type="submit">
                            Continuar registro
                        </button>
                    </div>
                </form>
            </div>
        </section>
        </>
    )
}
export default FormularioDatos;