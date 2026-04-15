const productos = [
  { nombre: "A", precio: 100 },
  { nombre: "B", precio: 50 },
  { nombre: "C", precio: 200 }
];

function filtrar(precioMin) {
  return new Promise(resolve => {
    setTimeout(() => {
      resolve(productos.filter(p => p.precio > precioMin));
    }, 1000);
  });
}

filtrar(80).then(console.log);

async function filtrarAsync() {
  console.log(await filtrar(80));
}

filtrarAsync();