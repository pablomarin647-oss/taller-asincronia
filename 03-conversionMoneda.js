function convertirMoneda(valor, tasa) {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve(valor * tasa);
    }, 1000);
  });
}

convertirMoneda(100, 0.25).then(console.log);

async function convertirAsync() {
  const res = await convertirMoneda(200, 0.3);
  console.log(res);
}

convertirAsync();