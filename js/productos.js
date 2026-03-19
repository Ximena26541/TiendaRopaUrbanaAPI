let productos = [];

// Cargar productos desde API
fetch("https://fakestoreapi.com/products")
.then(res => res.json())
.then(data => {

    // Adaptamos los datos de la API a tu formato
productos = data
.filter(p => 
    p.category === "men's clothing" || 
    p.category === "women's clothing"
)
.map(p => ({
    id: p.id,
    nombre: p.title,
    precio: p.price,
    categoria: p.category,
    imagen: p.image
}));

    mostrar(productos);
})
.catch(error => console.log("Error:", error));


// MOSTRAR PRODUCTOS 
function mostrar(lista){

let contenedor = document.getElementById("productos");

contenedor.innerHTML="";

for(let i=0;i<lista.length;i++){

let p = lista[i];

contenedor.innerHTML +=
`
<div class="col-md-4">
<div class="card mb-3">

<img src="${p.imagen}" class="card-img-top" style="height:250px; object-fit:contain;">

<div class="card-body">

<h5>${p.nombre}</h5>

<p>$${p.precio}</p>

<button onclick="agregarCarrito(${p.id})" class="btn btn-success">
Agregar
</button>

</div>

</div>
</div>
`;

}

}


// FILTRO (adaptado a API)

function filtrar(){

let categoria = document.getElementById("categoria").value;

let resultado = productos.filter(p =>

    categoria == "todos" ||
    (categoria == "men" && p.categoria.includes("men")) ||
    (categoria == "women" && p.categoria.includes("women"))

);

mostrar(resultado);

}
