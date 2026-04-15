function validarIngresos(i){ return Promise.resolve(i>1000); }
function historial(ok){ return Promise.resolve(ok); }

async function prestamo() {
  try {
    if (!(await validarIngresos(1500))) throw "Sin ingresos";
    if (!(await historial(true))) throw "Mal historial";
    console.log("Préstamo aprobado");
  } catch(e){ console.log(e); }
}

prestamo();