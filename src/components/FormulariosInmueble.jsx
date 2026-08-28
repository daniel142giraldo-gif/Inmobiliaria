import { useState } from "react";

function FormulariosInmueble({ inmuebles, setinmuebles, setvista, inmueble}) {

    const [nuevoinmueble, setnuevoinmueble] = useState({
        foto: null,
        codigo: "",
        tipo: "",
        direccion: "",
        ciudad: "",
        barrio: "",

        operacion: "",
        precio: "",
        estado: "",

        area: "",
        habitaciones: "",
        baño: "",
        garajes: "",

        descripcion: ""

    });

    const registrarInmueble = (e) => {
        e.preventDefault();
      
        if (nuevoinmueble.codigo.trim() === "")
            {
                alert("Ingresar codigo de inmueble")
      
                return; 
        }

        if (nuevoinmueble.tipo.trim() === "")
            {
                alert("Ingresar tipo de inmueble") 
        
                return; 
        }

        if (nuevoinmueble.direccion.trim() === "")
            {
                alert("Ingresar direccion") 
      
                return; 
        }

        if (nuevoinmueble.ciudad.trim() === "")
            {
                alert("Ingresar ciudad") 
      
                return; 
        }

        if (nuevoinmueble.barrio.trim() === "")
            {
                alert("Ingresar barrio") 
      
                return; 
        }

        if (nuevoinmueble.operacion.trim() === "")
            {
                alert("Ingresar tipo de operacion")
          
                return; 
        }
      
        if (nuevoinmueble.precio.trim() === "")
            {
                alert("Ingresar precio")
      
                return; 
        }

        if (nuevoinmueble.estado.trim() === "")
            {
                alert("Ingresar estado del inmueble") 
        
                return; 
        }

        if (nuevoinmueble.area.trim() === "")
            {
                alert("Ingresar area") 
      
                return; 
        }

        if (nuevoinmueble.habitaciones.trim() === "")
            {
                alert("Ingresar numero de habitaciones") 
      
                return; 
        }

        if (nuevoinmueble.baño.trim() === "")
            {
                alert("Ingresar numero de baños") 
      
                return; 
        }

        if (nuevoinmueble.garajes.trim() === "")
            {
                alert("Ingresar numero de garajes") 
      
                return; 
        }

        if (nuevoinmueble.descripcion.trim() === "")
            {
                alert("Ingresar descripcion del inmueble") 
      
                return; 
        }

        setinmuebles([
            ...inmuebles,
            nuevoinmueble
        ])
    
        setvista("inmuebles");
    }

    return(
        <>
        <section>
            <div className="Formulario">
                <h2>Registro de inmueble</h2>
                <form onSubmit={registrarInmueble}>
                    <div className="infoBasica">
                        <div className="grupo">
                            <label>Fotografia</label>
                            <input id="foto" type="file" accept="image/*" 
                            value={nuevoinmueble.foto}
                            onChange={(e) => setnuevoinmueble({
                                ...nuevoinmueble,
                                foto: e.target.value})} />
                        </div>
                        <div className="grupo">
                            <label>Codigo del inmueble</label>
                            <input id="codigo" type="number" placeholder="Ingrese codigo de inmueble" 
                            value={nuevoinmueble.codigo}
                            onChange={(e) => setnuevoinmueble({
                                ...nuevoinmueble,
                                codigo: e.target.value})} />
                        </div>
                        <div>
                            <label>Tipo de inmueble</label>
                            <select
                                className="select"
                                id="tipo"
                                value={nuevoinmueble.tipo}
                                onChange={(e) => setnuevoinmueble({
                                    ...nuevoinmueble,
                                    tipo: e.target.value
                                })}
                            >
                                <option value="">Seleccione un tipo</option>
                                <option value="Casa">Casa</option>
                                <option value="Apartamento">Apartamento</option>
                            </select>
                        </div>
                        <div className="grupo">
                            <label>Direccion del inmueble</label>
                            <input id="direccion" type="text" placeholder="Ingrese la direccion del inmueble" 
                            value={nuevoinmueble.direccion}
                            onChange={(e) => setnuevoinmueble({
                                ...nuevoinmueble,
                                direccion: e.target.value})} />
                        </div>
                        <div className="grupo">
                            <label>Ciudad del inmueble</label>
                            <input id="ciudad" type="text" placeholder="Ingrese su ciudad" 
                            value={nuevoinmueble.ciudad}
                            onChange={(e) => setnuevoinmueble({
                                ...nuevoinmueble,
                                ciudad: e.target.value})} />
                        </div>
                        <div className="grupo">
                            <label>Barrio del inmueble</label>
                            <input id="barrio" type="text" placeholder="Ingrese el barrio del inmueble" 
                            value={nuevoinmueble.barrio}
                            onChange={(e) => setnuevoinmueble({
                                ...nuevoinmueble,
                                barrio: e.target.value})} />
                        </div>
                    </div>

                    <div className="infoComercial">
                        <div className="grupo">
                            <label>Tipo de operacion</label>
                            <select
                                className="select"
                                id="operacion"
                                value={nuevoinmueble.operacion}
                                onChange={(e) => setnuevoinmueble({
                                    ...nuevoinmueble,
                                    operacion: e.target.value
                                })}
                            >
                                <option value="">Seleccione una operación</option>
                                <option value="Venta">Venta</option>
                                <option value="Arriendo">Arriendo</option>
                            </select>
                        </div>
                        <div className="grupo">
                            <label>Precio del inmueble</label>
                            <input id="precio" type="number" placeholder="Ingrese el precio del inmueble" 
                            value={nuevoinmueble.precio}
                            onChange={(e) => setnuevoinmueble({
                                ...nuevoinmueble,
                                precio: e.target.value})} />
                        </div>
                        <div className="grupo">
                            <label>Estado del inmueble</label>
                            <input id="estado" type="text" placeholder="Ingrese el estado del inmueble" 
                            value={nuevoinmueble.estado}
                            onChange={(e) => setnuevoinmueble({
                                ...nuevoinmueble,
                                estado: e.target.value})} />
                        </div>
                    </div>

                    <div className="caracteristicas">
                        <div className="grupo">
                            <label>Area del inmueble</label>
                            <input id="area" type="text" placeholder="Ingrese el area del inmueble" 
                            value={nuevoinmueble.area}
                            onChange={(e) => setnuevoinmueble({
                                ...nuevoinmueble,
                                area: e.target.value})} />
                        </div>
                        <div className="grupo">
                            <label>Habitaciones del inmueble</label>
                            <input id="habitaciones" type="number" placeholder="Ingrese el numero de habitaciones" 
                            value={nuevoinmueble.habitaciones}
                            onChange={(e) => setnuevoinmueble({
                                ...nuevoinmueble,
                                habitaciones: e.target.value})} />
                        </div>
                        <div className="grupo">
                            <label>Baños del inmueble</label>
                            <input id="baño" type="number" placeholder="Ingrese el numero de baños" 
                            value={nuevoinmueble.baño}
                            onChange={(e) => setnuevoinmueble({
                                ...nuevoinmueble,
                                baño: e.target.value})} />
                        </div>
                        <div className="grupo">
                            <label>Garajes del inmueble</label>
                            <input id="garajes" type="text" placeholder="Ingrese el numero de garajes" 
                            value={nuevoinmueble.garajes}
                            onChange={(e) => setnuevoinmueble({
                                ...nuevoinmueble,
                                garajes: e.target.value})} />
                        </div>
                    </div>

                    <div className="descripcion">
                        <div className="grupo">
                            <label>Descripcion</label>
                            <input id="descripcion" type="text" placeholder="Ingrese la descripcion del inmueble" 
                            value={nuevoinmueble.descripcion}
                            onChange={(e) => setnuevoinmueble({
                                ...nuevoinmueble,
                                descripcion: e.target.value})} />
                        </div>
                    </div>

                    <button className='boton' type="submit">
                        Registrar inmueble
                    </button>
                </form>


            </div>
        </section>
        </>
    )
}

export default FormulariosInmueble;