const usuarios = [
  { id:1, nombre:"Ana"},
  { id:2, nombre:"Luis"}
];

function buscar(id) {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      const user = usuarios.find(u => u.id === id);
      user ? resolve(user) : reject("No encontrado");
    }, 1000);
  });
}

buscar(1).then(console.log).catch(console.log);

async function buscarAsync() {
  try {
    console.log(await buscar(2));
  } catch (e) {
    console.log(e);
  }
}

buscarAsync();