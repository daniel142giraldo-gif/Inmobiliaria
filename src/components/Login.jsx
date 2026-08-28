import { useState } from "react";

function Login({ usuarios, setusuario, setvista}) {
    
    const [correo, setcorreo] = useState("");

    const [password, setpassword] = useState("");

    const iniciarSesion = (e) => {
        e.preventDefault();

        if (correo.trim() === "") {
            alert("No puedes iniciar sesion sin escribir el correo")
            return;
        }
        
        if (password.trim() === "") {
            alert("No puedes iniciar sesion sin escribir la contraseña")
            return;
        }

        const usuarioEncontrado = usuarios.find(
            (usuario) =>
                usuario.correo === correo &&
                usuario.password === password
        );
    
        if (!usuarioEncontrado) {
            alert("Correo o contraseña incorrectos");
            return;
        }
    
        setusuario(usuarioEncontrado);
    
        setvista("inicio");
    }


    return(
        <>
        <section>
            <div className="Formulario">
                <h2>Iniciar sesion</h2>
                <form onSubmit={iniciarSesion}>
                    <div className="grupo">
                        <label>Correo electronico</label>
                        <input id="correo" type="email" placeholder="Ingrese su correo" 
                        value={correo}
                        onChange={(e) => setcorreo(e.target.value)} />
                    </div>
                    <div className="grupo">
                        <label>Contraseña</label>
                        <input id="password" type="password" placeholder="Ingrese su contraseña" 
                        value={password}
                        onChange={(e) => setpassword(e.target.value)} />
                    </div>

                    <button className='boton' type="submit">
                        Iniciar sesion
                    </button>
                </form>

                <div className="botones">
                    <p>¿No tienes cuenta?</p>
                    <button type="button" onClick={() => setvista("registro")}>
                        Registrarse
                    </button>
                </div>


            </div>
        </section>
        </>
    )
}
export default Login;