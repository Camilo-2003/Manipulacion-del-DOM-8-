const h1 = document.createElement("h1");

h1.textContent = "Estoy siendo creado por un Create";
'Estoy siendo creado por un Create'

const padre = document.querySelector("footer");

padre.append(h1);


const firstItem = document.querySelector(`li`);
console.log(firstItem);  // Muestra: <li>Item 1</li>

// Eliminamos el primer <li> directamente usando el método remove()
firstItem.remove();  // Elimina el <li> que se seleccionó

// Seleccionamos la lista <ul> y eliminamos su primer hijo usando removeChild
const list = document.querySelector(`ul`);
list.removeChild(list.firstElementChild);  // Elimina el primer <li> 


const foo = document.querySelector("footer");

const pp = foo.querySelector("p");

const clonar = pp.cloneNode(true);

foo.append(clonar);

clonar.textContent = "Cambiando el texto .......";
'Cambiando el texto .......'

//Remplazar 1

const footer = document.querySelector("footer");

const parrafoOriginal = footer.querySelector("p");

const parrafoClone = parrafoOriginal.cloneNode(true);

footer.append(parrafoClone);

parrafoClone.textContent = "Yo soy el clon";
'Yo soy el clon'

const replace1 = footer.children[0];

replace1.replaceWith(parrafoClone);

//Remplazar 2

const header = document.querySelector("header");

const h1Origin = header.querySelector("h1");

const h1Clon = h1Origin.cloneNode(true);

header.append(h1Clon);

h1Clon.textContent = "Yo soy el h1 clonado";

const replace = header.children[0];

replace.replaceWith(h1Clon);