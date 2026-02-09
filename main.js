const contenedorProductos = document.querySelector("#tablaProductos tbody");
const inputBuscar = document.getElementById("inputBuscar");
const btnBuscar = document.getElementById("btnBuscar");
const numerosPaginas = document.getElementById("numerosPaginas");
const btnPrev = document.getElementById("btnPrev");
const btnNext = document.getElementById("btnNext");
const selectCategoria = document.getElementById("selectCategoria");
const ordenarSelect = document.getElementById("ordenar");

let skip = 0;
const limit = 10;
let total = 0;
let filtros = {};



// Cargamos los productos
function cargarProductos() {
  let url = `https://dummyjson.com/products?limit=${limit}&skip=${skip}`;

  if (filtros.busqueda) {
    url = `https://dummyjson.com/products/search?q=${filtros.busqueda}&limit=${limit}&skip=${skip}`;
  }

  if (filtros.categoria) {
    url = `https://dummyjson.com/products/category/${filtros.categoria}`;
  }

  if (filtros.ordenar) {
    url += `&sortBy=${filtros.ordenar.campo}&order=${filtros.ordenar.tipo}`;
  }

  fetch(url)
    .then(res => res.json())
    .then(data => {
      
      total = data.total || data.products.length;
      mostrarProductos(data.products);
      actualizarPaginacion();
    })
    .catch(err => console.error("Error cargando productos:", err));
}

// Mostrar los productos
function mostrarProductos(productos) {
  contenedorProductos.innerHTML = "";

  if (!productos || productos.length === 0) {
    contenedorProductos.innerHTML = `
      <tr>
        <td colspan="7">No se encontraron productos</td>
      </tr> `;
    return;
  }

  productos.forEach(producto => {
    const tr = document.createElement("tr");

     tr.innerHTML = `
      <td>${producto.id}</td>
      <td><img src="${producto.thumbnail}" width="60"></td>
      <td>${producto.title}</td>
      <td>$${producto.price}</td>
      <td>${producto.category}</td>
      <td>${producto.stock}
      <td>
        <a href="detalle.html?id=${producto.id}" class="btn-detalle">Ver</a>
        <a href="editar.html?id=${producto.id}" class="btn-editar">Editar</a>
        <button class="btn-eliminar">Eliminar</button>
      </td>
    `;
    const btnEliminar = tr.querySelector(".btn-eliminar");

    btnEliminar.addEventListener("click", (e) => {
    e.stopPropagation();
    if (confirm(`¿Eliminar "${producto.title}"?`)) {
      tr.remove();
      alert("Producto eliminado correctamente ✅");
    }
  });

    contenedorProductos.appendChild(tr);
  });
}

//Buscar productos
function buscarProductos(texto) {
  filtros = texto ? { busqueda: texto } : {};
  skip = 0;
  cargarProductos();
}

btnBuscar.addEventListener("click", () => {
  buscarProductos(inputBuscar.value);
});

inputBuscar.addEventListener("keydown", e => {
  if (e.key === "Enter") buscarProductos(inputBuscar.value);
});

//Mostrar por categorias
fetch("https://dummyjson.com/products/categories")
  .then(res => res.json())
  .then(categorias => {
    categorias.forEach(cat => {
      selectCategoria.innerHTML += 
        `<option value="${cat.slug}">${cat.name}</option>`;
    });
  });
selectCategoria.addEventListener("change", () => {
  filtros = selectCategoria.value ? { categoria: selectCategoria.value } : {};
  skip = 0;
  cargarProductos();
});

// ORDENAMIENTO de los productos
ordenarSelect.addEventListener("change", () => {
  if (!ordenarSelect.value) return;

  const [campo, tipo] = ordenarSelect.value.split("-");
  filtros.ordenar = { campo, tipo };
  skip = 0;
  cargarProductos();
});

//paginacion 
function actualizarPaginacion() {
  const paginaActual = Math.floor(skip / limit) + 1;
  const totalPaginas = Math.ceil(total / limit);
  const maxBotones = 6;

  numerosPaginas.innerHTML = "";

  let inicio = Math.max(1, paginaActual - Math.floor(maxBotones / 2));
  let fin = inicio + maxBotones - 1;

  if (fin > totalPaginas) {
    fin = totalPaginas;
    inicio = Math.max(1, fin - maxBotones + 1);
  }

  for (let i = inicio; i <= fin; i++) {
    const btn = document.createElement("button");
    btn.textContent = i;

    if (i === paginaActual) {
      btn.classList.add("activo");
    }

    btn.addEventListener("click", () => {
      skip = (i - 1) * limit;
      cargarProductos();
    });

    numerosPaginas.appendChild(btn);
  }

  
}


btnNext.addEventListener("click", () => {
  if (skip + limit < total) {
    skip += limit;
    cargarProductos();
  }
});

btnPrev.addEventListener("click", () => {
  if (skip > 0) {
    skip -= limit;
    cargarProductos();
  }
});


cargarProductos();
