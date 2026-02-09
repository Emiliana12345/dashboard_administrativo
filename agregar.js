const selectCategoria = document.getElementById("category");

fetch("https://dummyjson.com/products/categories")
  .then(res => res.json())
  .then(categorias => {
    categorias.forEach(cat => {
      const option = document.createElement("option");

      // DummyJSON ahora regresa objetos
      option.value = cat.slug;      // lo que se envía
      option.textContent = cat.name; // lo que se muestra

      selectCategoria.appendChild(option);
    });
  })
  .catch(err => console.error("Error cargando categorías:", err));


// Función para crear producto
const crearproducto = () => {
  const titulo = document.getElementById("title").value;
  const precio = document.getElementById("price").value;
  const stock = document.getElementById("stock").value;
  const categoria = document.getElementById("category").value;
  const marca = document.getElementById("brand").value;
  const descripcion = document.getElementById("description").value;
  const imagen = document.getElementById("image").value;
  const mensaje = document.getElementById("mensaje-exito");

  if (!titulo || !precio || !stock || !categoria || !descripcion) {
    alert("Completa los datos obligatorios...");
    return;
  }

  const producto = {
    title: titulo,
    price: parseFloat(precio),
    stock: parseInt(stock),
    category: categoria,
    brand: marca,
    description: descripcion,
    thumbnail: imagen || "https://dummyjson.com/image/400x200?type=webp&text=" + titulo
  };

  fetch("https://dummyjson.com/products/add", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(producto)
  })
    .then(response => response.json())
    .then(data => {
      mensaje.style.display = "block";
      mensaje.innerHTML = `
        <h3>✅ Producto creado correctamente</h3>
        <p><strong>ID:</strong> ${data.id}</p>
        <p><strong>Título:</strong> ${data.title}</p>
        <p><strong>Precio:</strong> $${data.price}</p>
        <p><strong>Stock:</strong> ${data.stock}</p>
        <p><strong>Categoría:</strong> ${data.category}</p>
        <p><strong>Marca:</strong> ${data.brand || "N/A"}</p>
        <p><strong>Descripción:</strong> ${data.description}</p>
        <p><strong>Imagen:</strong> ${data.thumbnail}</p>
      `;
       setTimeout(() => {window.location.href = `index.html?id=${data.id}`;}, 3000);


    })
    .catch(error => {
      mensaje.style.display = "block";
      mensaje.innerHTML = `
        <strong>❌ Error al crear el producto</strong><br>
        ${error}
      `;
    });
};

document.getElementById("btnCancelar").addEventListener("click", () => {
  window.location.href = "index.html";
});

