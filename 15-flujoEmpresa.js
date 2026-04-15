function auth(){ return Promise.resolve(true); }
function data(){ return Promise.resolve({info:"datos"}); }

async function flujo() {
  try {
    await auth();
    const d = await data();
    console.log("OK flujo:", d);
  } catch(e){
    console.log(e);
  }
}

flujo();