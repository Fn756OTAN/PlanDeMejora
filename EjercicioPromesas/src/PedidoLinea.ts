let reto: boolean = true;


const tomarPedido = new Promise((resolve:Function, reject: Function) => {
        setTimeout(() => {
            resolve(`EL PEDIDO HA SIDO TOMADO 🥡`)
        }, 1000)
})

const preparaPedido = new Promise((resolve: Function, reject: Function) => {
    if (Math.random() < 0.3) {
        setTimeout(() =>{
            resolve(`EL PEDIDO SE ESTA PREPARANDO 🫕`)
        }, 2000)
    }else{
        setTimeout(() =>{
            reject(`TENEMOS PROBLEMAS CON EL PEDIDO TARDARA UN POCO MAS DE LO ESPERADO 🫑`)
            reto =false;
            return reto;
        }, 4000)
    }
})

const entregarPedido = new Promise ((resolve: Function, reject: Function) => {
    if (reto === true) {
        setTimeout(() => {
            resolve(`PEDIDO ENTREGADO CON EXITO 🏁`)
        }, 3500)
    }else{
        setTimeout(() => {
            reject(`PEDIDO ENTREGADO CON EXITO 🏁`)
        }, 5500)
    }
})

async function procesarPedido() {
    try{
        console.log(1);
        const resultTomarPedido  = await tomarPedido;
        const resultpreparPedido = await preparaPedido;
        const resultEntregarPedidp = await entregarPedido;
        console.log(resultTomarPedido)
        console.log(resultpreparPedido);
        console.log(resultEntregarPedidp);

    }catch(err){
        console.log(`error`, err);
        
    }
}

