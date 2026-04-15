function generarID() {
  return "ID-" + Math.floor(Math.random()*1000);
}

async function pedido() {
  const id = generarID();
  const total = 300;
  console.log({ id, total, estado:"enviado" });
}

pedido();