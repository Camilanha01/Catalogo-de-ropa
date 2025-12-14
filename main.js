'use strict';

/* PRODUCTOS POR CATEGORIA*/
let productos = [
  {
    id: 1,
    nombre: "Street Pulse",
    precio: 32500,
    imagen: "./img/producto-1.jpg",
    descripcion:
      "La remera básica con cuello redondo y manga corta esta confeccionada en jersey 24/1 peinado de algodón 100%. Este modelo es ideal para quienes buscan comodidad y versatilidad en su vestuario diario.",
    categoria: "Remeras",
  },
  {
    id: 2,
    nombre: "Urban Drift",
    precio: 38900,
    imagen: "./img/producto-2.jpg",
    descripcion:
      "Descubre la REMERA Urban Drift, una prenda que combina estilo y comodidad en cada detalle. Confeccionada en jersey pesado 20/1 100% algodón, esta remera presenta un diseño de cuello redondo y manga corta, ideal para cualquier ocasión.",
    categoria: "Remeras",
  },
  {
    id: 3,
    nombre: "Noir Basic",
    precio: 29000,
    imagen: "./img/producto-3.jpg",
    descripcion:
      "La Remera Noir Basic es la fusión perfecta entre comodidad y estilo. Con un cuello redondo y manga corta, esta prenda destaca por su confección en jersey pesado 20/1 100% algodón, brindando una sensación suave y agradable al tacto.",
    categoria: "Remeras",
  },
  {
    id: 4,
    nombre: "Retro Wave",
    precio: 33600,
    imagen: "./img/producto-4.jpg",
    descripcion:
      "La remera cuello redondo manga corta que redefine la comodidad y el estilo. Confeccionada en jersey pesado 20/1 100% algodón, esta prenda es perfecta para el uso diario, brindando una sensación suave y agradable al tacto.",
    categoria: "Remeras",
  },
  {
    id: 5,
    nombre: "Tokyo Shade",
    precio: 34700,
    imagen: "./img/producto-5.jpg",
    descripcion:
      "Descubre el Jean Regular 'Tokyo Shade', la prenda que combina elegancia y confort en un solo diseño. Confeccionado en una tela de algodón elastizado de alta calidad, este jean de fondo azul se adapta a tu cuerpo, brindando una silueta estilizada gracias a su moldería regular.",
    categoria: "Pantalones",
  },
  {
    id: 6,
    nombre: "Ghost Wear",
    precio: 36200,
    imagen: "./img/producto-6.jpg",
    descripcion:
      "Descubrí el Jean Regular 'Ghost Wear', un semi-chupín elaborado en tela de algodón con elastano, que combina flexibilidad y resistencia para acompañarte todo el día. Su fondo azul intenso y los bolsillos traseros con alegorías bordadas le dan un toque único y sofisticado.",
    categoria: "Pantalones",
  },
  {
    id: 7,
    nombre: "Flex Dark",
    precio: 37800,
    imagen: "./img/producto-7.jpg",
    descripcion:
      "Descubre el estilo y la comodidad con nuestro Jean Mom Black C/Roturas, una prenda que redefine tu guardarropa. Este pantalón en denim rígido negro de Capricornio es ideal para quienes buscan un look moderno y casual.",
    categoria: "Pantalones",
  },
  {
    id: 8,
    nombre: "Denim Smoke",
    precio: 39900,
    imagen: "./img/producto-8.jpg",
    descripcion:
      "Descubre el Pantalón Baggy Cargo Black, una prenda que combina lo mejor del denim rígido con un diseño moderno y funcional. Este pantalón se caracteriza por sus recotes en la pierna y bolsillos cargo con tapa, perfectos para quienes buscan un toque distintivo en su vestuario.",
    categoria: "Pantalones",
  },
  {
    id: 9,
    nombre: "Neos Riot",
    precio: 31800,
    imagen: "./img/producto-9.jpg",
    descripcion:
      "Descubrí el Buzo con Cierre 'CERTIFY', una prenda diseñada para quienes buscan comodidad y estilo duradero. Confeccionado en friza invisible premium de 320 gramos, este buzo mantiene su estructura y estabilidad a lo largo del tiempo, asegurando un uso prolongado sin perder su forma.",
    categoria: "Buzos",
  },
  {
    id: 10,
    nombre: "Block Core",
    precio: 33000,
    imagen: "./img/producto-10.jpg",
    descripcion:
      "Confeccionado en Friza invisible premium de 320 Grm, este buzo con capucha doble forrada no solo se siente increíble, sino que también mantiene su estructura y estabilidad a lo largo del tiempo.",
    categoria: "Buzos",
  },
  {
    id: 11,
    nombre: "Color Drop",
    precio: 36500,
    imagen: "./img/producto-11.jpg",
    descripcion:
      "Una prenda confeccionada en Friza invisible premium de 320 Grm que asegura durabilidad y resistencia. Su diseño relaxed te brinda libertad de movimiento, convirtiéndolo en el aliado perfecto para tus días activos.",
    categoria: "Buzos",
  },
  {
    id: 12,
    nombre: "Essential Raw",
    precio: 39000,
    imagen: "./img/producto-12.jpg",
    descripcion:
      "Confeccionado en Friza invisible premium de 320 Grm, este buzo mantiene su estructura y estabilidad a lo largo del tiempo, asegurando que luzcas impecable en cada uso.",
    categoria: "Buzos",
  },
];
let carrito = []; //variable global para el carrito

document.addEventListener("DOMContentLoaded", () => { //eveto (DOMContentLoaded) termina de cargar todo el HTML
  const contenedorProductos = document.getElementById("contenedor-productos");
  const listaCarrito = document.getElementById("lista-carrito");
  const totalCarrito = document.getElementById("total-carrito");
  const btnVaciarCarrito = document.getElementById("vaciar-carrito");
  const filtros = document.querySelectorAll(".filtro");
  const btnAgregarDesdeModal = document.getElementById("btnAgregarDesdeModal");
  let productoModalActual = null;

  //lo que se va a mostrar en pantalla
  function mostrarProductos(categoria) { //filtra x categoria
    contenedorProductos.innerHTML = "";

    const productosFiltrados =
      categoria === "Todos"
        ? productos
        : productos.filter((p) => p.categoria === categoria);

    productosFiltrados.forEach((producto) => {
      const col = document.createElement("div");
      col.className = "col-md-6 col-lg-4 mb-4";

      const card = document.createElement("div");
      card.className = "card h-100 text-center";

      const img = document.createElement("img");
      img.src = producto.imagen;
      img.alt = producto.nombre;
      img.className = "card-img-top";

      const body = document.createElement("div");
      body.className = "card-body d-flex flex-column";

      const titulo = document.createElement("h5");
      titulo.className = "card-title";
      titulo.textContent = producto.nombre;

      const precio = document.createElement("p");
      precio.className = "card-text fw-bold";
      precio.textContent = `$${producto.precio.toLocaleString("es-AR")}`;

      const btnDetalle = document.createElement("button");
      btnDetalle.className = "btn btn-outline-secondary mb-2 ver-detalle";
      btnDetalle.textContent = "Ver detalle";
      btnDetalle.dataset.id = producto.id;

      const btnAgregar = document.createElement("button");
      btnAgregar.className = "btn btn-dark boton-item";
      btnAgregar.textContent = "Agregar al Carrito";
      btnAgregar.dataset.id = producto.id;

      // Orden de los productos y el armado
      body.appendChild(titulo);
      body.appendChild(precio);
      body.appendChild(btnDetalle);
      body.appendChild(btnAgregar);

      card.appendChild(img);
      card.appendChild(body);
      col.appendChild(card);
      contenedorProductos.appendChild(col);
    });

    activarBotones();
  }

  /* BOTONES */
  function activarBotones() {
    document.querySelectorAll(".boton-item").forEach(btn => {
    btn.addEventListener("click", () => {
      const id = btn.dataset.id;
      const producto = productos.find(p => p.id == id);
      agregarAlCarrito(producto);
    });
  });

  document.querySelectorAll(".ver-detalle").forEach(btn => {
    btn.addEventListener("click", mostrarDetalleProducto);
  });
  }

  /* QUE SE VEA BIEN EL CARRITO */
  function renderizarCarrito() {
    listaCarrito.innerHTML = "";

    const resumen = {};
    carrito.forEach((p) => {
      if (resumen[p.id]) {
        resumen[p.id].cantidad++;
      } else {
        resumen[p.id] = { ...p, cantidad: 1 };
      }
    });

    Object.values(resumen).forEach((p) => {
      const item = document.createElement("li");
      item.className =
        "list-group-item d-flex justify-content-between align-items-center";

      // Contenedor izquierdo la imagen y el nombre
      const izquierda = document.createElement("div");
      izquierda.className = "d-flex align-items-center";

      const img = document.createElement("img");
      img.src = p.imagen;
      img.alt = p.nombre;
      img.width = 50;
      img.className = "me-2 rounded";

      const nombre = document.createElement("span");
      nombre.className = "item-titulo";
      nombre.textContent = p.nombre;

      izquierda.appendChild(img);
      izquierda.appendChild(nombre);

      // Contenedor derecho 
      const derecha = document.createElement("div");
      derecha.className = "d-flex align-items-center";

      const grupoCantidad = document.createElement("div");
      grupoCantidad.className = "input-group input-group-sm me-3";

      const btnRestar = document.createElement("button");
      btnRestar.className = "btn btn-outline-secondary btn-restar";
      btnRestar.type = "button";
      btnRestar.textContent = "−";

      const inputCantidad = document.createElement("input");
      inputCantidad.className = "form-control text-center cantidad";
      inputCantidad.type = "text";
      inputCantidad.value = p.cantidad;
      inputCantidad.disabled = true;

      const btnSumar = document.createElement("button");
      btnSumar.className = "btn btn-outline-secondary btn-sumar";
      btnSumar.type = "button";
      btnSumar.textContent = "+";

      grupoCantidad.appendChild(btnRestar);
      grupoCantidad.appendChild(inputCantidad);
      grupoCantidad.appendChild(btnSumar);

      const spanPrecio = document.createElement("span");
    spanPrecio.className = "me-3";
    spanPrecio.textContent = `$${(p.precio * p.cantidad).toLocaleString("es-AR")}`;

    const btnEliminar = document.createElement("button");
    btnEliminar.className = "btn btn-sm btn-danger btn-eliminar";
    btnEliminar.type = "button";
    btnEliminar.innerHTML = "&times;";

    derecha.appendChild(grupoCantidad);
    derecha.appendChild(spanPrecio);
    derecha.appendChild(btnEliminar);

    // Agregar ambos lados al ítem
    item.appendChild(izquierda);
    item.appendChild(derecha);
    listaCarrito.appendChild(item);

    // Eventos
    btnSumar.addEventListener("click", () => {
      const cantidadActual = carrito.filter(prod => prod.id === p.id).length;
      if (cantidadActual < 10) {
        carrito.push(p);
        renderizarCarrito();
      } else {
        alert("Solo se pueden agregar hasta 10 unidades de este producto.");
      }
    });

    btnRestar.addEventListener("click", () => {
      const index = carrito.findIndex(prod => prod.id === p.id);
      if (index !== -1) {
        carrito.splice(index, 1);
        renderizarCarrito();
      }
    });

    btnEliminar.addEventListener("click", () => {
      carrito = carrito.filter(prod => prod.id !== p.id);
      renderizarCarrito();
    });
  });

  actualizarTotal();
  document.getElementById("cantidad-carrito").textContent = `(${carrito.length})`;
  document.getElementById("modalCarritoLabel").innerHTML =
    `<i class="fa-solid fa-cart-shopping me-2"></i> Carrito (${carrito.length})`;
  }

  /* AGREGAR AL CARRITO */
  function agregarAlCarrito(producto) { //llamar x ID
    const cantidadActual = carrito.filter((p) => p.id === producto.id).length;

    if (cantidadActual >= 10) {
      alert("Solo se pueden agregar hasta 10 unidades de este producto.");
      return;
    }

    carrito.push(producto);
    renderizarCarrito();

    //Notificaciones push PARA NO USAR UN ALERT
    const toast = new bootstrap.Toast(document.getElementById("avisoAgregado"));
    toast.show();
  }

  /* MODAL DETALLE */
  function mostrarDetalleProducto(e) {
    const id = e.currentTarget.dataset.id;
    const producto = productos.find((p) => p.id == id);

    if (!producto) return;

    document.getElementById("detalle-titulo").textContent = producto.nombre;
    document.getElementById("detalle-descripcion").textContent = producto.descripcion;
    document.getElementById("detalle-imagen").src = producto.imagen;
    document.getElementById("detalle-precio").textContent = `$${producto.precio.toLocaleString("es-AR")}`;

    productoModalActual = producto; // ← esto faltaba

    const modal = new bootstrap.Modal(document.getElementById("modalDetalle"));
    modal.show();
  }

  function actualizarTotal() {
    const total = carrito.reduce((acc, p) => acc + p.precio, 0);
    totalCarrito.textContent = `${total.toLocaleString("es-AR")}`;
  }

  btnVaciarCarrito.addEventListener("click", () => {
    carrito = []; // vaciar TODO
    renderizarCarrito();
  });

  /* FINALIZAR COMPRA */
  const btnFinalizarCompra = document.getElementById("finalizar-compra");

  btnFinalizarCompra.addEventListener("click", () => {
    if (carrito.length === 0) {
      alert(
        "El carrito está vacío. Agrega productos antes de finalizar la compra."
      );
      return;
    }

    carrito = [];
    renderizarCarrito();      //todo este choclo limpia el carrito
    actualizarTotal();

    alert("¡Gracias por tu compra!");
  });

  filtros.forEach((btn) => {
    btn.addEventListener("click", () => {
      mostrarProductos(btn.dataset.categoria);
    });
  });

  btnAgregarDesdeModal.addEventListener("click", () => {
    if (productoModalActual) {
      agregarAlCarrito(productoModalActual);
    }

    //CERRAR MODAL
    const modal = bootstrap.Modal.getInstance(document.getElementById("modalDetalle"));
    modal.hide();
  });

  mostrarProductos("Todos");
  
});


