// OBJETO CARRITO MEJORADO
const carrito = {
    items: [],

    agregarItem(producto) {
        this.items.push(producto);
        this.renderizarCarrito();
    },

    eliminarItem(index) {
        this.items.splice(index, 1);
        this.renderizarCarrito();
    },

    vaciarCarrito() {
        this.items = [];
        this.renderizarCarrito();
    },

    calcularTotal() {
        return this.items.reduce((sum, p) => sum + p.price, 0);
    },

    renderizarCarrito() {
        const contenedor = document.getElementById("items-carrito");
        contenedor.innerHTML = "";

        this.items.forEach((p, index) => {
            const div = document.createElement("div");

            div.innerHTML = `
                <p>${p.title} - $${p.price}</p>
                <button class="btn-eliminar" data-id="${index}">Eliminar</button>
                <hr>
            `;

            contenedor.appendChild(div);
        });

        document.getElementById("total").innerText = this.calcularTotal();

        // Activar botones "Eliminar"
        document.querySelectorAll(".btn-eliminar").forEach(btn => {
            btn.addEventListener("click", (e) => {
                const id = e.target.getAttribute("data-id");
                carrito.eliminarItem(id);
            });
        });
    }
};

// aqui se encuentra la descipcion del producto 
const descripciones = [
    "Producto de excelente calidad.",
    "Producto de calidad.",
    "Ideal para uso diario.",
    "Recomendado por expertos.",
    "Garantía incluida.",
    "Edición especial limitada."
];

const catalogo = document.getElementById("catalogo-productos");

// FUNCIÓN PARA CARGAR PRODUCTOS DESDE LA API
async function cargarProductos() {
    const response = await fetch("https://fakestoreapi.com/products");
    const productos = await response.json();

    productos.forEach((p, index) => {

        // Descripción personalizada
        const desc = descripciones[index % descripciones.length];

        const card = document.createElement("div");
        card.classList.add("card");

        card.innerHTML = `
            <img src="${p.image}">
            <h3>${p.title}</h3>
            <p><b>$${p.price}</b></p>
            <p>${desc}</p>
            <button class="btn-add">Añadir al carrito</button>
        `;

        // EVENTO DEL BOTÓN "Añadir al carrito"
        card.querySelector(".btn-add").addEventListener("click", () => {
            const productoCarrito = {
                title: p.title,
                price: p.price,
                desc: desc
            };

            carrito.agregarItem(productoCarrito);
        });

        catalogo.appendChild(card);
    });

    // Añadir botón vaciar carrito si no existe
    let botonVaciar = document.getElementById("btn-vaciar");

    if (!botonVaciar) {
        botonVaciar = document.createElement("button");
        botonVaciar.id = "btn-vaciar";
        botonVaciar.textContent = "Vaciar carrito";
        botonVaciar.style.marginTop = "10px";
        botonVaciar.style.background = "#d9534f";
        botonVaciar.style.color = "white";
        botonVaciar.style.padding = "10px";
        botonVaciar.style.width = "100%";

        document
            .getElementById("carrito")
            .appendChild(botonVaciar);

        botonVaciar.addEventListener("click", () => {
            carrito.vaciarCarrito();
        });
    }
}

cargarProductos();
