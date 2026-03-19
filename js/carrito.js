let carrito = JSON.parse(localStorage.getItem("carrito")) || [];

function agregarCarrito(id){

    let producto = productos.find(p => p.id === id);

    if(producto){

        carrito.push(producto);

        localStorage.setItem("carrito", JSON.stringify(carrito));

        alert("Producto agregado al carrito");

    } else {
        console.log("Producto no encontrado");
    }
}