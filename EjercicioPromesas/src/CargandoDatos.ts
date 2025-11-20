function fetchData(): Promise<string>{
    return new Promise ((resolve, reject) =>{
        setTimeout(() => {
            if(Math.random() > 0.5) {
                resolve("exito");
            }else{
                reject(new Error("Fallo"));
            }
        }, 1000)
    })
}


fetchData()
.then((resultado) =>{
    console.log(resultado);
})
.catch((error) => {
    console.error(error.message);
})
.finally(() => {
    console.log(`Siempre se ejecuta`);
    
})