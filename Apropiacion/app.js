/*Constantes */
const formulario = document.querySelector('form');
const nombre = document.querySelector('#nombre');
const descripcion = document.querySelector('#cuerpo');
const tareas = document.querySelector('#tareas');

/*Evento */

formulario.addEventListener('submit', (evento) => {
    evento.preventDefault(); // NO recargues la página

    // Quita la clase error de este ellemento, Si el input tenía error (borde rojo) → se lo quita
    nombre.classList.remove('error');
    descripcion.classList.remove('error');

    if (nombre.value === '' || descripcion.value === '')
    { 
        nombre.value.trim();
        descripcion.value.trim();
        nombre.classList.remove('error');
        descripcion.classList.remove('error');
        alert("Campos vacios, por favor completarlos...");
        return;
    }
    else if (nombre.value === '')
    {
        nombre.classList.remove('error');
        alert("Campos vacio, por favor completar el nombre...")
        return
    }
    else if (descripcion.value === '')
    {
        descripcion.classList.remove('error');
        alert("Campos vacio, por favor completar la descripción...")
        return
    }

    const tareaNombre = document.createElement('p');
    tareaNombre.textContent = `Nombre: ${nombre.value}`;
    tareas.appendChild(tareaNombre);
    
    const tareaDescripcion = document.createElement('p');
    tareaDescripcion.textContent = `Descripción: ${descripcion.value}`;
    tareas.appendChild(tareaDescripcion);
    
    

    formulario.reset();
});