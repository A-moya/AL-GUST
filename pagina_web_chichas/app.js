//const sizeRadios = document.querySelectorAll('input[name="producto"]');
const toppingCheckboxes = document.querySelectorAll('input[name="topping"]');
const summary = document.getElementById('summary');

  // Obtener todos los botones de añadir
const botonesAñadir = document.querySelectorAll('.btn-anadir');
  // Obtener todos los botones de restar
const botonesRestar = document.querySelectorAll('.btn-restar');


  // Botones para sumar cantidades 
  document.querySelectorAll('.btn-anadir').forEach(boton => {
  boton.addEventListener('click', () => {
    const contenedor = boton.parentElement;
    const input = contenedor.querySelector('.cantidad');
    if (input) {
      input.value = parseInt(input.value) + 1;
      calculateTotal(); // actualiza el total si quieres que sea dinámico
    }
  });
});

  // Botones para restar cantidades 
  document.querySelectorAll('.btn-restar').forEach(boton => {
    boton.addEventListener('click', () => {
      const contenedor = boton.parentElement;
      const input = contenedor.querySelector('.cantidad');
      if (input) {
        const valor = parseInt(input.value);
        if (valor > 1) {
          input.value = valor - 1;
          calculateTotal();
        }
      }
    });
  });


//desde aqui se pueden agregar vasos al carrito

let carrito = [];
const listaCarrito = document.getElementById('carrito');

document.getElementById('agregarCarrito').addEventListener('click', () => {
  // Obtener tamaño seleccionado
  const tamañoSeleccionado = document.querySelector('input[name="producto"]:checked');
  if (!tamañoSeleccionado) {
    alert("Por favor selecciona un tamaño de vaso.");
    return;
  }

  const tamaño = tamañoSeleccionado.value;
  const precioBase = parseInt(tamañoSeleccionado.dataset.price);

  // Obtener cantidad
  const cantidadInput = tamañoSeleccionado.closest('div').querySelector('.cantidad');
  const cantidad = parseInt(cantidadInput.value);

  // Obtener toppings
  const toppingsSeleccionados = Array.from(document.querySelectorAll('input[name="topping"]:checked'));
  const toppings = toppingsSeleccionados.map(t => ({
    nombre: t.value,
    precio: parseInt(t.dataset.price)
  }));

  // Calcular subtotal
  let subtotal = precioBase * cantidad;
  toppings.forEach(t => subtotal += t.precio);

  

  // Crear el item de pedido
  const item = {
    tamaño,
    cantidad,
    toppings,
    subtotal
  };

  carrito.push(item);
  actualizarVistaCarrito();
  actualizarTotal();


  document.querySelectorAll('.topping-checkbox').forEach(checkbox => {
  checkbox.checked = false;// limpia los campos seleccionados para los topings en el html
});

document.querySelectorAll('.vasos-chekbox').forEach(checkbox => {
  checkbox.checked = false;// limpia los campos seleccionados para los vasos en el html 
});

document.querySelectorAll('.cantidad').forEach(input=> {
    input.value = input.min || 1; // actualiza las cantidades luego de agregar items al carrito
});


});

function actualizarVistaCarrito() {
  listaCarrito.innerHTML = ''; // Limpiar lista

  let total = 0; // Inicializar total

  carrito.forEach((item, index) => {
    
    const li = document.createElement('li');
    const nombresToppings = item.toppings.length > 0
      ? item.toppings.map(t => t.nombre).join(", ")
      : "Sin toppings";

    li.textContent = `${item.cantidad} vaso(s) de ${item.tamaño} con ${nombresToppings} - Subtotal: $${item.subtotal}`;

    // Botón para eliminar el ítem del carrito
    const btnEliminar = document.createElement('button');
    btnEliminar.textContent = "Eliminar";
    btnEliminar.addEventListener('click', () => {
      carrito.splice(index, 1);
      actualizarVistaCarrito(); // Se vuelve a calcular el total
      actualizarTotal();
      total += item.subtotal; // Acumular subtotal

    });

    li.appendChild(btnEliminar);
    listaCarrito.appendChild(li);
  });
}

// funcion para actualizar el total neto del pedido
function actualizarTotal(){
  let total = 0;

  carrito.forEach(item =>{
    total += item.subtotal;
  });



  document.getElementById("summary").textContent = "" + total.toLocaleString();
}



// funcion para enviar pedido

function enviarPedido() {

    console.log("enviarPedido fue llamada");

  const nombre = document.getElementById("nombre").value.trim();
  const direccion = document.getElementById("Direccion").value.trim();
  const telefono = document.getElementById("Telefono").value.trim();

  if (!nombre || !direccion || !telefono) {
    alert("Por favor completa tu nombre, dirección y teléfono.");
    return;
  }

  if (carrito.length === 0) {
    alert("Tu carrito está vacío. Agrega al menos un vaso.");
    return;
  }

  let mensaje = `Hola, soy ${nombre}. Quiero hacer el siguiente pedido:\n\n`;

  carrito.forEach((item, i) => {
    const toppings = item.toppings.length > 0
      ? item.toppings.map(t => t.nombre).join(", ")
      : "Sin toppings";
    
    mensaje += ` ITEM${i + 1}: ${item.cantidad} de ${item.tamaño} con ${toppings}. Subtotal: $${item.subtotal}\n`;
  });

  const totalPedido = carrito.reduce((acc, item) => acc + item.subtotal, 0);
  mensaje += `\n📦 Total del pedido: $${totalPedido}\n📍 Dirección: ${direccion}\n📞 Teléfono: ${telefono}`;

  const numeroWhatsApp = "573005457173"; 
  const url = `https://wa.me/${numeroWhatsApp}?text=${encodeURIComponent(mensaje)}`;
  window.open(url, '_blank');

   // 🧹 Limpiar todo
  carrito = [];
  actualizarVistaCarrito();

  document.getElementById("nombre").value = "";
  document.getElementById("Direccion").value = "";
  document.getElementById("Telefono").value = "";

  // Limpiar selección de vaso y toppings
  document.querySelectorAll('input[name="producto"]').forEach(r => r.checked = false);
  document.querySelectorAll('input[name="topping"]').forEach(cb => cb.checked = false);
  document.querySelectorAll('.cantidad').forEach(inp => inp.value = "1");

  //limpia el campo del total neto del pedido
  document.getElementById("summary").textContent = "";

}


// boton para enviar pedido 

window.addEventListener('load', function () {

  const confirmBtn = document.getElementById("confirm");

  if (confirmBtn) {
    confirmBtn.addEventListener("click", enviarPedido);
  } else {
    console.error("No se encontró el botón de confirmación.");
    
  }

  document.getElementById("Telefono").addEventListener("input", function (e) {
  // Elimina cualquier carácter que no sea dígito y limita a 10 caracteres
  this.value = this.value.replace(/\D/g, '').slice(0, 10);
});

});

let indexBanner = 0;

function moverSlide(dir) {
  const track = document.getElementById("slider-track");
  const slides = track.querySelectorAll("img");
  const total = slides.length;

  indexBanner = (indexBanner + dir + total) % total;
  track.style.transform = `translateX(-${indexBanner * 100}%)`;
}

setInterval(() => {
  moverSlide(1);
}, 5000);

  function toggleCategoria(header) {
    const contenedor = header.parentElement;
    contenedor.classList.toggle('activa');
  }

