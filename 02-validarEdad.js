function validarEdad(edad) {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      if (edad >= 18) resolve("Acceso permitido");
      else reject("Acceso denegado");
    }, 1000);
  });
}

validarEdad(20)
  .then(console.log)
  .catch(console.log);

async function validarEdadAsync() {
  try {
    const res = await validarEdad(15);
    console.log(res);
  } catch (e) {
    console.log(e);
  }
}

validarEdadAsync();