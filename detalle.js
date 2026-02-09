const seccionDetalle = document.getElementById("detalle");
const detalleContenido = document.querySelector(".detalle-contenido");
const btnVolver = document.getElementById("volver");

// Leer el ID del producto desde la URL (?id=5)
const urlParams = new URLSearchParams(window.location.search);
const PRODUCTO_ID = urlParams.get("id");

if (!PRODUCTO_ID) {
  detalleContenido.innerHTML = "<p>No se encontró el producto.</p>";
} else {
  cargarDetalle(PRODUCTO_ID);
}

// Función para cargar detalle
function cargarDetalle(id) {
  fetch(`https://dummyjson.com/products/${id}`)
    .then(res => res.json())
    .then(producto => {
      let opinionesHTML = "";

      if (producto.reviews && producto.reviews.length > 0) {
        producto.reviews.forEach(review => {
          const estrellas = "★".repeat(review.rating) + "☆".repeat(5 - review.rating);
          const inicial = review.reviewerName.charAt(0).toUpperCase();
          opinionesHTML += `
            <div class="review">
              <p><strong>${review.reviewerName}</strong></p>
              <div class="review-rating">
                <span class="stars">${estrellas}</span>
                <span class="rating-number">${review.rating.toFixed(1)}</span>
              </div>
              <p>"${review.comment}"</p>
            </div>
          `;
        });
      } else {
        opinionesHTML = "<p>No hay opiniones disponibles.</p>";
      }

      detalleContenido.innerHTML = `
        <h2>${producto.title}</h2>
        <img src="${producto.thumbnail}" alt="${producto.title}">
        <p><strong>Descripción:</strong> ${producto.description}</p>
        <p><strong>Precio:</strong> $${producto.price}</p>
        <p><strong>Marca:</strong> ${producto.brand}</p>
        <p><strong>Categoría:</strong> ${producto.category}</p>

        <hr>
        <h3>Opiniones de usuarios</h3>
        ${opinionesHTML}
      `;
      
    })
    .catch(err => console.error("Error cargando detalle:", err));
}
