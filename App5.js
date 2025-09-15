// const listItems = document.querySelectorAll("li");
// listItems.forEach((item) => {
//     item.addEventListener("click", (evento) => {
//         evento.target.classList.toggle("highlight");
//     });
// });

//Delegación
const list = document.querySelector("ul");
list.addEventListener("click", (evento) => {
    evento.target.closest("li").classList.toggle("highlight");
});