const button = document.querySelector("button");

const buttonClicked = (evento) => {
    console.log("Evento:", evento);
    console.log("Evento:", evento.target.id);
    console.log("Evento:", evento.target.textContent);
    // console.log("Evento:", evento.target.textContent = "cambiando a clickeado");
};

button.addEventListener("click", buttonClicked);

