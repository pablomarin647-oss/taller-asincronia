function login(user, pass) {
  return validarUsuario(user, pass)
    .then(res => "Bienvenido " + user);
}

login("admin", "1234")
  .then(console.log)
  .catch(console.log);

async function loginAsync() {
  try {
    const res = await login("admin", "1234");
    console.log(res);
  } catch (e) {
    console.log(e);
  }
}

loginAsync();