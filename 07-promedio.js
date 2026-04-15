function promedio(notas) {
  return new Promise(resolve => {
    setTimeout(() => {
      const prom = notas.reduce((a,b)=>a+b,0)/notas.length;
      resolve(prom);
    }, 1000);
  });
}

promedio([4,5,3]).then(console.log);

async function promedioAsync() {
  console.log(await promedio([5,5,4]));
}

promedioAsync();