import { useState } from "react";

function RegistroUsuario({ usuarios, setusuarios, setvista}) {

    const [nuevousuario, setnuevousuario] = useState({
        nombre: "",
        correo: "",
        telefono: "",
        ciudad: "",
        password: "",
        rol: ""

    });

    const registroUsuarios = (e) => {
        e.preventDefault();

        if (nuevousuario.nombre.trim() === "")
            {
                alert("Ingresar nombre completo")
          
                return; 
        }
      
        if (nuevousuario.correo.trim() === "")
            {
                alert("Ingresar correo")
      
                return; 
        }

        if (nuevousuario.telefono.trim() === "")
            {
                alert("Ingresar telefono") 
        
                return; 
        }

        if (nuevousuario.ciudad.trim() === "")
            {
                alert("Ingresar la ciudad") 
      
                return; 
        }

        if (nuevousuario.password.trim() === "")
            {
                alert("Ingresar la contraseña") 
      
                return; 
        }

        if (nuevousuario.rol.trim() === "")
            {
                alert("Seleccionar rol") 
      
                return; 
        }

        setusuarios([
            ...usuarios,
            nuevousuario
        ])
    
        setvista("login");
    }


    return(
        <>
        <section>
            <div className="Formulario">
                <h2>Registro de usuario</h2>
                <form onSubmit={registroUsuarios}>
                    <div className="grupo">
                        <label>Nombre completo</label>
                        <input id="nombre" type="text" placeholder="Ingrese su nombe completo" 
                        value={nuevousuario.nombre}
                        onChange={(e) => setnuevousuario({
                            ...nuevousuario,
                            nombre: e.target.value})} />
                    </div>
                    <div className="grupo">
                        <label>Correo</label>
                        <input id="correo" type="email" placeholder="Ingrese su correo" 
                        value={nuevousuario.correo}
                        onChange={(e) => setnuevousuario({
                            ...nuevousuario,
                            correo: e.target.value})} />
                    </div>
                    <div className="grupo">
                        <label>Telefono</label>
                        <input id="telefono" type="text" placeholder="Ingrese su numero de telefono" 
                        value={nuevousuario.telefono}
                        onChange={(e) => setnuevousuario({
                            ...nuevousuario,
                            telefono: e.target.value})} />
                    </div>
                    <div className="grupo">
                        <label>Ciudad</label>
                        <input id="ciudad" type="text" placeholder="Ingrese su ciudad" 
                        value={nuevousuario.ciudad}
                        onChange={(e) => setnuevousuario({
                            ...nuevousuario,
                            ciudad: e.target.value})} />
                    </div>
                    <div className="grupo">
                        <label>Contraseña</label>
                        <input id="password" type="password" placeholder="Ingrese su contraseña" 
                        value={nuevousuario.password}
                        onChange={(e) => setnuevousuario({
                            ...nuevousuario,
                            password: e.target.value})} />
                    </div>
                    <div className="select">
                        <label>Seleccione un rol</label>
                        <select
                            value={nuevousuario.rol}
                            onChange={(e) =>
                                setnuevousuario({
                                    ...nuevousuario,
                                    rol: e.target.value
                                })
                            }
                        >
                            <option value="">Seleccione un rol</option>
                            <option value="Cliente">Cliente</option>
                            <option value="Inmobiliaria">Inmobiliaria</option>
                        </select>
                    </div>

                    <button className='boton' type="submit">
                        Registrarse
                    </button>
                </form>


            </div>
        </section>
        </>
    )
}
export default RegistroUsuario;