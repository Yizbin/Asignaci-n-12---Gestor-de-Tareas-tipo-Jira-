
const entradaTarea = document.getElementById('taskInput');
const botonCrear = document.getElementById('addTaskBtn');
const listaTareas = document.getElementById('taskList');

let tareas = [];

document.addEventListener('DOMContentLoaded', () => {
    const tareasGuardadas = localStorage.getItem('misTareasJira');
    if (tareasGuardadas) {
        tareas = JSON.parse(tareasGuardadas);
        // Mostrar cada tarea guardada en la pantalla
        tareas.forEach(tarea => renderizarTarea(tarea));
    }
});

function guardarTareas() {
    localStorage.setItem('misTareasJira', JSON.stringify(tareas));
}

function renderizarTarea(tarea) {
    const elementoLi = document.createElement('li');
    elementoLi.dataset.id = tarea.id; 

    const textoSpan = document.createElement('span');
    textoSpan.textContent = tarea.texto;
    if (tarea.completada) textoSpan.classList.add('completed'); 

    const botonEditar = document.createElement('button');
    botonEditar.textContent = '✎';
    botonEditar.className = 'btn-edit';

    const botonEliminar = document.createElement('button');
    botonEliminar.textContent = 'X';
    botonEliminar.className = 'btn-delete';

    elementoLi.appendChild(textoSpan);
    elementoLi.appendChild(botonEditar);
    elementoLi.appendChild(botonEliminar);
    
    listaTareas.appendChild(elementoLi);
}

function procesarNuevaTarea() {
    const texto = entradaTarea.value.trim();
    if (!texto) return; 

    const nuevaTarea = {
        id: Date.now(), 
        texto: texto,
        completada: false
    };

    tareas.push(nuevaTarea);
    renderizarTarea(nuevaTarea);
    guardarTareas();
    
    entradaTarea.value = ''; 
}

botonCrear.addEventListener('click', procesarNuevaTarea);

entradaTarea.addEventListener('keydown', (evento) => {
    if (evento.key === 'Enter') procesarNuevaTarea();
});

listaTareas.addEventListener('click', (evento) => {
    const elementoClickeado = evento.target;
    const elementoLi = elementoClickeado.closest('li');
    
    if (!elementoLi) return; 

    const idTarea = Number(elementoLi.dataset.id);
    const indiceTarea = tareas.findIndex(t => t.id === idTarea);

    if (elementoClickeado.classList.contains('btn-delete')) {
        elementoLi.parentNode.removeChild(elementoLi); 
        tareas.splice(indiceTarea, 1); 
        guardarTareas();
    } 
    else if (elementoClickeado.classList.contains('btn-edit')) {
        const nuevoTexto = prompt('Edita tu tarea:', tareas[indiceTarea].texto);
        
        if (nuevoTexto !== null && nuevoTexto.trim() !== '') {
            tareas[indiceTarea].texto = nuevoTexto.trim();
            elementoLi.querySelector('span').textContent = tareas[indiceTarea].texto;
            guardarTareas();
        }
    } 
    else if (elementoClickeado.tagName.toLowerCase() === 'span') {
        elementoClickeado.classList.toggle('completed'); // Alternar el tachado
        tareas[indiceTarea].completada = !tareas[indiceTarea].completada;
        guardarTareas();
    }
});