function Perfil()
{
    return(
        <section>
            <img src={foto} alt="Foto de perfil" />
            <h2>Información personal</h2>
            <ul>
              <li>Nombre completo: Daniel Alejandro Escobar Giraldo</li>
              <li>Edad: 22 años</li>
              <li>Ciudad: Bogotá D.C.</li>
              <li>Correo electrónico: daniel142giraldo@gmail.com</li>
              <li>Programa de formación: 321 456 7890</li>
            </ul>
        </section>
    )
}
export default Perfil;