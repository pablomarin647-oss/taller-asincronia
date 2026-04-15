// ================= PROMESAS =================
function operar(a, b, tipo) {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      if (tipo === "division" && b === 0) {
        return reject("No se puede dividir por 0");
      }

      let resultado;

      switch (tipo) {
        case "suma": resultado = a + b; break;
        case "resta": resultado = a - b; break;
        case "multiplicacion": resultado = a * b; break;
        case "division": resultado = a / b; break;
        default: return reject("Operación inválida");
      }

      resolve(resultado);
    }, 1000);
  });
}

operar(10, 2, "suma")
  .then(r => console.log("Promesa:", r))
  .catch(err => console.log(err));

// ================= ASYNC/AWAIT =================
async function operarAsync(a, b, tipo) {
  try {
    const result = await operar(a, b, tipo);
    console.log("Async:", result);
  } catch (error) {
    console.log(error);
  }
}

operarAsync(10, 0, "division");