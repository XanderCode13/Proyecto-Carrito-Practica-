//Selecting our Car Div//
const carrito = document.querySelector("#carrito");

//Selecting our courses list//
const listaCursos = document.querySelector("#lista-cursos");

//Selecting our cart container//
const contenedorCarrito = document.querySelector("#lista-carrito tbody");

//Selecting our clear cart button//
const limpiarCarrito = document.querySelector("#vaciar-carrito");

let articulosCarrito = [];

//Listening the clicks on our courses div//
cargarEventListeners();
function cargarEventListeners() {
  listaCursos.addEventListener("click", agregarCurso);

  carrito.addEventListener("click", eliminarCurso);

  limpiarCarrito.addEventListener("click", vaciarCarrito);
}


//Creating the Functions//
function agregarCurso(event) {
  event.preventDefault();
  if (event.target.classList.contains("agregar-carrito")) {
    const cursoSeleccionado = event.target.parentElement.parentElement;

    infoCurso(cursoSeleccionado);
  }
}

function infoCurso(cursoSeleccionado) {
  infoCart = {
    imagen: cursoSeleccionado.querySelector("img").src,
    nombre: cursoSeleccionado.querySelector(".info-card h4").textContent,
    precio: cursoSeleccionado.querySelector(".precio span").textContent,
    id: cursoSeleccionado.querySelector("a").getAttribute("data-id"),
    cantidad: 1,
  };

  //Confirming if the course is already in the cart//
  const existe = articulosCarrito.some((curso) => curso.id === infoCart.id);

  //Adding the elements to the cart Array//
  if (existe) {
    articulosCarrito.forEach(function (curso) {
      if (curso.id === infoCart.id) {
        curso.cantidad = ++curso.cantidad;
      }
    });
  } else {
    articulosCarrito = [...articulosCarrito, infoCart];
  }

  carritoHTML(articulosCarrito);
}

// //Creating the HTML for the cart//
function carritoHTML() {
  //clear previous HTML//
  limpiarHTML();

  articulosCarrito.forEach((articulo) => {
    const row = document.createElement("tr");
    row.innerHTML = `
       <td>
         <img src="${articulo.imagen}" width="150">
       </td>
       <td>
         ${articulo.nombre}
       </td>
       <td>
         ${articulo.precio}
       </td>
       <td>
         ${articulo.cantidad}
       </td>
       <td>
        <a href="#" class="borrar-curso" data-id=${articulo.id}> X </a>
       </td>
     `;

    contenedorCarrito.appendChild(row);
  });
}

//Funcion para limpiar el carrito en cada iteracion//
function limpiarHTML() {
  while (contenedorCarrito.firstChild) {
    contenedorCarrito.removeChild(contenedorCarrito.firstChild);
  }
}

//trigger vaciar carrito


//Funcion vaciar Carrito
function vaciarCarrito(event) {
  if ((event.target.id = "vaciar-carrito")) {
    while (contenedorCarrito.firstChild) {
      contenedorCarrito.removeChild(contenedorCarrito.firstChild);
    }
    articulosCarrito = [];
  }
}

//Configuring the button to delete a course//

function eliminarCurso(event) {
  // console.log(event.target.classList.contains("borrar-curso"));
  if (event.target.classList.contains("borrar-curso")) {
    const id = event.target.dataset.id;
    const articulo = articulosCarrito.find((articulo) => articulo.id === id);
    if (!articulo) return;
    if (articulo.cantidad > 1) {
      articulo.cantidad--;
    } else {
      //Deleting the course using Filter//
      articulosCarrito = articulosCarrito.filter(
        (articulo) => articulo.id !== id,
      );
    }
    carritoHTML();
  }
}
