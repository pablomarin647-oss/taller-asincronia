function factura(items) {
  return new Promise(resolve => {
    setTimeout(() => {
      let total = items.reduce((a,b)=>a+b.precio,0);
      let iva = total * 0.19;
      resolve({ total, iva, totalFinal: total + iva });
    }, 1000);
  });
}

factura([{precio:100},{precio:200}]).then(console.log);

async function facturaAsync() {
  console.log(await factura([{precio:50},{precio:50}]));
}

facturaAsync();