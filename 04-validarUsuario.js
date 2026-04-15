function validarUsuario(user, pass) {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      if (user === "admin" && pass === "1234") {
        resolve("Usuario válido");
      } else {
        reject("Usuario inválido");
      }
    }, 1000);
  });
}

validarUsuario("admin", "1234")
  .then(console.log)
  .catch(console.log);

async function validar() {
  try {
    console.log(await validarUsuario("admin", "1234"));
  } catch (e) {
    console.log(e);
  }
}

validar();