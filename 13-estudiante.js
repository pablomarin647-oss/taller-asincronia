function registrar(est) {
  return new Promise(resolve => {
    setTimeout(() => resolve("Estudiante guardado"), 1000);
  });
}

async function run() {
  console.log(await registrar({nombre:"Juan"}));
}

run();