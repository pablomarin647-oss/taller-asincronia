async function compra() {
  try {
    await validarUsuario("admin","1234");
    await validarStock(10,3);
    const total = await factura([{precio:100},{precio:50}]);
    console.log("Compra OK", total);
  } catch (e) {
    console.log("Error:", e);
  }
}

compra();