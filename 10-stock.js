function validarStock(stock, solicitud) {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      if (solicitud > stock) reject("Sin stock");
      else resolve("Compra aprobada");
    }, 1000);
  });
}

validarStock(10, 5).then(console.log).catch(console.log);

async function stockAsync() {
  try {
    console.log(await validarStock(5, 10));
  } catch (e) {
    console.log(e);
  }
}

stockAsync();