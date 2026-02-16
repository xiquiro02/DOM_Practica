console.log(document);
/*ORDEN DE OBJETOS EN JS
Imports - improtaciones
Const - Constantes
Let - Vsariables
Function - Funciones
Metodos 
Eventos */

/*Contantes*/
const parrafo = document.querySelector('p');
const parrafobyclass = document.querySelector('.parrafo');
const documento = document.querySelector('#documento');
const curso = document.createElement('p');
const nodos = document.querySelectorAll('p');
const body = document.querySelector('body');

/*Buscar los elementos por selector */
console.log(parrafo);
parrafo.textContent = "Ximena";

/*Buscar los elementos por clase */
console.log(parrafobyclass);
parrafobyclass.textContent = "Quintanilla";

/*Buscar los elementos por ID */
console.log(documento);
documento.textContent = "1005386499";

/*Crear y mostrar un párrafo nuevo*/
console.log(curso);
curso.textContent = 'ADSO 2994281';
document.body.appendChild(curso);

/*Buscar los elementos por nodos */
console.log(nodos);
for (let i = 0; i < nodos.length; i++)
{
    console.log(nodos[i]);
}

/*Eventos */
documento.addEventListener('click', () => {
    body.classList.toggle('bg'); // toggle: Alternar / cambiar / encender y apagar.
});

/*“Si el <body> NO tiene la clase bg, ponla.
   Si ya la tiene, quítala.” */