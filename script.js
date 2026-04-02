let productos = JSON.parse(localStorage.getItem("productos")) || [];
let gastos = JSON.parse(localStorage.getItem("gastos")) || [];
let historial = JSON.parse(localStorage.getItem("historial")) || [];

function guardar() {
    localStorage.setItem("productos", JSON.stringify(productos));
    localStorage.setItem("gastos", JSON.stringify(gastos));
    localStorage.setItem("historial", JSON.stringify(historial));
}

// 🔹 Navegación
function mostrarSeccion(id) {
    document.querySelectorAll(".seccion").forEach(s => s.classList.add("oculto"));
    document.getElementById(id).classList.remove("oculto");

    mostrarProductos();
    mostrarEditar();
    mostrarGastos();
    mostrarHistorial();
    mostrarGanancias();
}

// 🔹 INVENTARIO
function agregarProducto() {
    productos.push({
        nombre: nombreP.value,
        precio: parseFloat(precioP.value),
        cantidad: parseFloat(cantidadP.value)
    });

    guardar();
    mostrarProductos();
}

function mostrarProductos() {
    listaProductos.innerHTML = productos.map((p,i)=>`
        <div class="card">
            ID ${i} - ${p.nombre}<br>
            ${p.cantidad}g disponibles<br>
            $${p.precio}
        </div>
    `).join("");

    mostrarParaEnsalada();
}

// 🔹 EDITAR INVENTARIO
function mostrarEditar() {
    editarLista.innerHTML = productos.map((p,i)=>`
        <div class="card">
            ${p.nombre}<br>
            Cantidad:
            <input type="number" value="${p.cantidad}" 
            onchange="productos[${i}].cantidad = parseFloat(this.value); guardar();">

            Precio:
            <input type="number" value="${p.precio}" 
            onchange="productos[${i}].precio = parseFloat(this.value); guardar();">

            <button onclick="eliminarProducto(${i})">Eliminar</button>
        </div>
    `).join("");
}

function eliminarProducto(i) {
    productos.splice(i,1);
    guardar();
    mostrarEditar();
}

// 🔹 GASTOS
function agregarGasto() {
    gastos.push({
        nombre: nombreG.value,
        valor: parseFloat(valorG.value)
    });

    guardar();
    mostrarGastos();
}

function mostrarGastos() {
    listaGastos.innerHTML = gastos.map(g=>`
        <div class="card">
            ${g.nombre} - $${g.valor}
        </div>
    `).join("");
}

// 🔹 ENSALADA
let seleccion = {};

function mostrarParaEnsalada() {
    productosParaEnsalada.innerHTML = productos.map((p,i)=>`
        <div class="card">
            ${p.nombre} (${p.cantidad}g)
            <input type="number" placeholder="gramos"
            onchange="seleccion[${i}] = this.value">
        </div>
    `).join("");
}

let costoEnsaladaGlobal = 0;

function calcularCostoEnsalada() {
    let total = 0;

    for (let i in seleccion) {
        let p = productos[i];
        let gramos = parseFloat(seleccion[i]);

        if (gramos > p.cantidad) {
            alert("Stock insuficiente de " + p.nombre);
            return;
        }

        total += (p.precio / p.cantidad) * gramos;
    }

    gastos.forEach(g => total += g.valor);

    costoEnsaladaGlobal = total;
    costoEnsalada.innerText = total.toFixed(2);
}

// 🔹 VENTA + HISTORIAL
function calcularGanancia() {
    let precio = parseFloat(precioVenta.value);
    let ganancia = precio - costoEnsaladaGlobal;

    for (let i in seleccion) {
        productos[i].cantidad -= seleccion[i];
    }

    historial.push({
        fecha: new Date().toLocaleString(),
        costo: costoEnsaladaGlobal,
        venta: precio,
        ganancia: ganancia
    });

    guardar();

    gananciaFinal.innerText = ganancia.toFixed(2);

    mostrarProductos();
    mostrarHistorial();
    mostrarGanancias();
}

// 🔹 BORRAR HISTORIAL
function borrarHistorial() {
    historial = [];
    guardar();
    mostrarHistorial();
    mostrarGanancias();
}

// 🔹 HISTORIAL
function mostrarHistorial() {
    listaHistorial.innerHTML = historial.map(h=>`
        <div class="card">
            ${h.fecha}<br>
            Costo: $${h.costo}<br>
            Venta: $${h.venta}<br>
            Ganancia: $${h.ganancia}
        </div>
    `).join("");
}

// 🔹 GANANCIAS
function mostrarGanancias() {
    let total = 0;

    historial.forEach(h => total += h.ganancia);

    totalGanancias.innerText = total.toFixed(2);
    totalVentas.innerText = historial.length;
}

// INIT
mostrarProductos();
mostrarHistorial();
mostrarGanancias();