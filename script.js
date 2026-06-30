/* Referencias */

const tareaEntrada = document.getElementById("tarea-entrada");
const botonAgregar = document.getElementById("boton-agregar");
const mensaje = document.getElementById("mensaje");

/* Escuchadores */

botonAgregar.addEventListener("click", agregarTarea);

/* Función Agregar Tarea */

function agregarTarea() {
    //Generamos una variable para evaluar si hay texto o nadota

    const texto = tareaEntrada.value.trim()

    //Evaluar la constante texto
    
    if(texto) {
        tareaEntrada.value = "";
        mensaje.textContent = "Tarea creada correctamente"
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


   console.log(tareaContenedor);
   console.log(tareaTexto);
   console.log(iconosContenedor);
   console.log(iconoCompletado);
   console.log(iconoEliminar);
}

/* Al presionar la tecla enter se ejecuta Agregar Tarea */

tareaEntrada.addEventListener("keydown", (e) => {
    //Evaluar  la tecla presionada
    if(e.key === "enter") {
        agregarTarea();
    }
})