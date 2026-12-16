
const imagenPrincipal = document.getElementById("imagen-principal");
const contenedorMiniaturas = document.getElementById("contenedor-miniaturas");

const inputItem = document.getElementById("input-item");
const btnAgregar = document.getElementById("btn-agregar");
const listaItems = document.getElementById("lista-items");

// ==========================================
const imagenesCafe = [
  "https://images.unsplash.com/photo-1553292218-4892c2e7e1ae?q=80&w=387&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D",
  "https://images.unsplash.com/photo-1514432324607-a09d9b4aefdd?w=600",
  "https://images.unsplash.com/photo-1497935586351-b67a49e012bf?w=600",
  "https://images.unsplash.com/photo-1509042239860-f550ce710b93?w=600"
];

// Arreglo para almacenar los pedidos agregados a la caja 
let pedidoCafe = [];

// ======================GALERÍA DE IMÁGENES=============
const inicializarGaleria = () => {
  // Recorremos el arreglo con forEach 
  imagenesCafe.forEach((rutaImagen, indice) => {
    // Creamos <img> 
    const miniatura = document.createElement("img");
    miniatura.setAttribute("src", rutaImagen); 
    miniatura.setAttribute("alt", `Vista del café ${indice + 1}`);
    miniatura.classList.add("miniatura");

    // Marcamos la primera imagen como activa por defecto 
    if (indice === 0) {
      miniatura.classList.add("activa");
    }

    // click addEventListener 
    miniatura.addEventListener("click", () => {
      cambiarImagenPrincipal(rutaImagen, miniatura);
    });
    //  appendchild
    contenedorMiniaturas.appendChild(miniatura);
  });
};

const cambiarImagenPrincipal = (nuevaRuta, miniaturaSeleccionada) => {
  // Cambiamos la imagen grande
  imagenPrincipal.setAttribute("src", nuevaRuta);

  // Seleccionamos todas las miniaturas para quitarles la clase 'activa'
  const todasLasMiniaturas = document.querySelectorAll(".miniatura");
  todasLasMiniaturas.forEach((img) => {
    img.classList.remove("activa");
  });

  // Ressltamos la miniatura en la que hizo clic 
  miniaturaSeleccionada.classList.add("activa");
};

// ================LISTA DE PEDIDO ============================
const agregarItemPedido = () => {
  const texto = inputItem.value.trim();

  // Evitamos agregar ítems vacíos
  if (texto === "") {
    alert("Por favor, escribe un café o accesorio para agregar.");
    return;
  }

  // Agregamos el elemento al arreglo con push 
  pedidoCafe.push(texto);

  // Creamos el elemento <li>  
  const li = document.createElement("li");
  li.classList.add("item-pedido");

  // Creamos un <span> con textContent
  const spanTexto = document.createElement("span");
  spanTexto.textContent = texto;
  spanTexto.style.cursor = "pointer";

  // Evento para marcar/desmarcar como completado al hacer clic en el texto
  spanTexto.addEventListener("click", () => {
    spanTexto.classList.toggle("completado");
  });

  // Creamos el botón Eliminar 
  const btnEliminar = document.createElement("button");
  btnEliminar.textContent = "Eliminar";
  btnEliminar.classList.add("btn-eliminar");

  // Evento para eliminar el nodo del DOM y del arreglo
  btnEliminar.addEventListener("click", () => {
    li.remove(); // Elimina el nodo directamente del DOM 
    pedidoCafe = pedidoCafe.filter((item) => item !== texto); // Actualiza el arreglo 
  });

  // Armamos la estructura del <li> y la agregamos a la lista <ul> 
  li.appendChild(btnEliminar);
  listaItems.appendChild(li);

  // input
  inputItem.value = "";
  inputItem.focus();
};

// ==========================EVENTOS INICIALES Y ARRANQUE========================
btnAgregar.addEventListener("click", agregarItemPedido);

// Permitir agregar también presionando la tecla "Enter" en el input 
inputItem.addEventListener("keydown", (event) => {
  if (event.key === "Enter") {
    agregarItemPedido();
  }
});

// Ejecutamos la galería al cargar la página
inicializarGaleria();

// ==================CAMBIAR A CAFÉ BRASIL=========================
const btnCambiarBrasil = document.getElementById("btn-cambiar-brasil");
const etiquetaCafe = document.getElementById("etiqueta-cafe");
const tituloCafe = document.getElementById("titulo-cafe");
const precioCafe = document.getElementById("precio-cafe");
const descripcionCafe = document.getElementById("descripcion-cafe");

btnCambiarBrasil.addEventListener("click", () => {
  etiquetaCafe.textContent = "Origen Santos • Tueste Suave";
  tituloCafe.textContent = "Café Brasil - Selección Especial";
  precioCafe.textContent = "$ 16.900";
  descripcionCafe.textContent = "Cuerpo cremoso, baja acidez y notas dulces a nuez y cacao. Perfecto para cafetera italiana.";
  
  btnCambiarBrasil.textContent = "Mostrando Café Brasil";
  btnCambiarBrasil.disabled = true;
});