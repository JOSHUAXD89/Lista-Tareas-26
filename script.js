/* Referencias generales*/

const tareaEntrada = document.getElementById("tarea-entrada");
const botonAgregar = document.getElementById("boton-agregar");
const mensaje = document.getElementById("mensaje");
const contenedorTareas = document.getElementById("contenedor-tareas");
const contadorTotales = document.getElementById("tareas-totales");
const contadorCompletadas = document.getElementById("tareas-completadas"); 
const botonOcultar = document.getElementById("boton-ocultar");
const botonEliminar = document.getElementById("boton-eliminar");

console.log(botonOcultar);
console.log(botonEliminar);

/* Escuchadores */

botonAgregar.addEventListener("click", agregarTarea);
botonOcultar.addEventListener("click", ocultarCompletadas);
botonEliminar.addEventListener("click", eliminarCompletadas);

botonAgregar.addEventListener("click", agregarTarea);

/* Función Agregar Tarea */

function agregarTarea() {
    //Generamos una variable para evaluar si hay texto o nadota

    const texto = tareaEntrada.value.trim()

    //Evaluar la constante texto
    
    if(texto) {
        const elementoTarea = crearElementoTarea();
        contenedorTareas.append(elementoTarea);
        tareaEntrada.value = "";
        mensaje.textContent = "Tarea creada correctamente"
        //Actualizamos contadores
        actualizarContadores();
    } else {
        mensaje.textContent = "No escribiste nadota"
    }
}

/* Mostrar mensaje al escribir en el input */

tareaEntrada.addEventListener("input", () => {
    //Evaluar si el valor del input está vacío

    if( tareaEntrada.value.trim() === "") {
        mensaje.textContent = "Escribe tu primera tarea";
    } else {
        mensaje.textContent = "Al finalizar preciona enter";
    }
})

/* Función para crear el elemento tarea */

function crearElementoTarea() {
    //Crear elementos html de la tarea
   const tareaContenedor = document.createElement("div");
   const tareaTexto = document.createElement("p");
   const iconosContenedor = document.createElement("div");
   const iconoCompletado = document.createElement("i")
   const iconoEliminar = document.createElement("i");

    //Crear la estructura de la tarea

    iconosContenedor.append(iconoCompletado, iconoEliminar);
    tareaContenedor.append(tareaTexto, iconosContenedor);

    //Agregar las clases a los elementos

    tareaContenedor.classList.add("tarea");
    tareaTexto.classList.add("tarea-texto");
    iconosContenedor.classList.add("tarea-iconos");
    iconoCompletado.classList.add("bi", "bi-check-circle");
    iconoEliminar.classList.add("bi", "bi-trash2");

    //Agregar el texto que el usuario escriba en el input

    tareaTexto.innerText = tareaEntrada.value;

    //Escuchadores de los íconos
    iconoCompletado.addEventListener("click", (e) => {
        const tareaElemento = e.target.parentNode.parentNode;
        const esCpmpletada = tareaElemento.classList.contains("tareacompletada");

        tareaElemento.classList.toggle("tarea-completada");

        if(esCpmpletada) {
            e.target.classList.remove("bi-dash-circle");
            e.target.classList.add("bi-check-circle");
        } else {
            e.target.classList.remove("bi-check-circle")
            e.target.classList.add("bi-dash-circle");
        }

        //Actualizar contadores

        actualizarContadores();
        
    });

    iconoEliminar.addEventListener("click", (e) => {
        const tareaElemento = e.target.parentNode.parentNode;
        tareaElemento.remove();

        //Actualizar contadores

        actualizarContadores();
    }) 

    //Retornamos la estructura de la tarea
    return tareaContenedor;
   
}

/* Función Ocultar Completadas. Muestra y oculta las tareas marcadas como completadas */

let tareasOcultas = false; //Controlar el estado de las tareas

function ocultarCompletadas() {
    const tareasCompletadas = document.querySelectorAll(".tarea-completada");
    
    //Iteración de elementos - Recorrer colecciones

    tareasCompletadas.forEach( (tarea) => {
       
        if(tareasOcultas) {
            //Mostramos tareas
            tarea.style.display = "flex";
        } else {
            //Ocultamos tareas
            tarea.style.display = "none";
        }
        
    } );

    //Cambiamos el estilo de la variable
    
    tareasOcultas = !tareasOcultas;

    //Cambiar el texto del botón

    if(tareasOcultas) {
        botonOcultar.textContent = "Mostrar completadas"
    } else {
        botonOcultar.textContent = "Ocultar completadas"
    }
}

/* Función Eliminar Completadas. Ésto boora las tareas marcadas como completadas */

function eliminarCompletadas() {
    const tareasCompletadas = document.querySelectorAll(".tarea-completada")

    tareasCompletadas.forEach( tarea => tarea.remove() )

    //Actualizar los contadores

actualizarContadores();

}

/* Al presionar la tecla enter se ejecuta Agregar Tarea */

tareaEntrada.addEventListener("keydown", (e) => {
    //Evaluar  la tecla presionada
    if(e.key === "enter") {
        agregarTarea();
    }
})

/* Actualizamos los contadores */

function actualizarContadores() {

    //Contar todas las tareas

    const tareasTotales = document.querySelectorAll(".tarea");
    const tareasCompletadas = document.querySelectorAll(".tarea-completada");

    contadorTotales.textContent = tareasTotales.length;
    contadorCompletadas.textContent = tareasCompletadas.length;
} 

/* Al inicializar la página */

actualizarContadores();