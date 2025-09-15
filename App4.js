const formulario = document.getElementById("myForm"); 

formulario.addEventListener("submit", (evento) => {
    console.log(evento);

    // Prevenimos el comportamiento por defecto del formulario, que es recargar la página
    evento.preventDefault();
 
    const name = formulario.elements["name"].value;
    console.log(name);
 
    const email = formulario.elements["email"].value;
    console.log(email);

    console.log(`El nombre del usuario es ${name} y su correo es ${email}.`);
});
