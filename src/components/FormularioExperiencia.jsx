import { useState } from "react";

function FormularioExperiencia({ siguiente, anterior, persona, setpersona }) {

    const [Nuevaexperiencia, setNuevaexperiencia] = useState({
        empresa: "",
        cargo: "",
        tiempo: "",
        funciones: "",
        habilidades: "",
    });

    const actualizar = (campo, valor) => {
        setNuevaexperiencia({
            ...Nuevaexperiencia,
            [campo]: valor
        });
    };

    const agregarExperiencia = () => {
        if (Nuevaexperiencia.empresa.trim() === "") {
            alert("Ingrese la empresa.");
            return;
        }
        if (Nuevaexperiencia.cargo.trim() === "") {
            alert("Ingrese el cargo.");
            return;
        }
        if (Nuevaexperiencia.tiempo.trim() === "") {
            alert("Ingrese el tiempo de experiencia.");
            return;
        }
        if (Nuevaexperiencia.funciones.trim() === "") {
            alert("Ingrese las funciones desempeñadas.");
            return;
        }
        if (Nuevaexperiencia.habilidades.trim() === "") {
            alert("Ingrese las habilidades técnicas.");
            return;
        }

        setpersona({
            ...persona,
            experiencias: [
                ...persona.experiencias, Nuevaexperiencia
            ]
        });

        setNuevaexperiencia({
            empresa: "",
            cargo: "",
            tiempo: "",
            funciones: "",
            habilidades: "",
        });

    };

    const eliminarExperiencia = (indice) => {

        const experienciasActualizadas =
            persona.experiencias.filter(
                (_, i) => i !== indice
            );
        setpersona({
            ...persona,
            experiencias: experienciasActualizadas
        });
    };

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
                <h2>Registro de experiencia</h2>
                <form onSubmit={continuar}>
                    <div className="grupo">
                        <label>Empresa</label>
                        <input type="text" placeholder="Ingrese su empresa" 
                        value={Nuevaexperiencia.empresa}
                        onChange={(e) => actualizar("empresa", e.target.value)} />
                    </div>
                    <div className="grupo">
                        <label>Cargo</label>
                        <input type="text" placeholder="Ingrese su cargo" 
                        value={Nuevaexperiencia.cargo}
                        onChange={(e) => actualizar("cargo", e.target.value)} />
                    </div>
                    <div className="grupo">
                        <label>Tiempo de experiencia</label>
                        <input type="text" placeholder="Ingrese su tiempo de experiencia" 
                        value={Nuevaexperiencia.tiempo}
                        onChange={(e) => actualizar("tiempo", e.target.value)} />
                    </div>
                    <div className="grupo">
                        <label>Funciones desempeñadas</label>
                        <input type="text" placeholder="Ingrese sus funciones desempeñadas" 
                        value={Nuevaexperiencia.funciones}
                        onChange={(e) => actualizar("funciones", e.target.value)} />
                    </div>
                    <div className="grupo">
                        <label>Habilidades Tecnicas</label>
                        <input type="text" placeholder="Ingrese sus habilidades" 
                        value={Nuevaexperiencia.habilidades}
                        onChange={(e) => actualizar("habilidades", e.target.value)} />
                    </div>
                    <div className="grupo">

                        <button
                            type="button"
                            onClick={agregarExperiencia}
                        >
                            + Agregar experiencia
                        </button>

                    </div>
                    <div className="lista-experiencia">
                        <h3>Experiencias Registradas</h3>
                        {persona.experiencias?.length > 0 ? (
                            persona.experiencias.map(
                                (experiencia, indice) => (
                            

                                <div 
                                    key={indice} className="experiencia">
    
                                    <p>
                                            Empresa: {experiencia.empresa}
                                        </p>

                                        <p>
                                            Cargo: {experiencia.cargo}
                                        </p>

                                        <p>
                                            Tiempo: {experiencia.tiempo}
                                        </p>

                                        <p>
                                            Funciones:
                                            {" "}
                                            {experiencia.funciones}
                                        </p>

                                        <p>
                                            Habilidades:
                                            {" "}
                                            {experiencia.habilidades}
                                        </p>


                                        <button
                                            type="button"
                                            onClick={() =>
                                                eliminarExperiencia(indice)
                                            }
                                        >
                                            Eliminar
                                        </button>

                                    </div>
                                )
                            )

                        ) : (

                            <p>
                                No se han registrado experiencias.
                            </p>

                        )}

                    </div>


                    <div className="botones">

                        <button type="submit">
                            Vista previa
                        </button>


                        <button
                            type="button"
                            onClick={anterior}
                        >
                            Anterior
                        </button>

                    </div>

                </form>

            </div>
        </section>
        </>
    );
}

export default FormularioExperiencia;