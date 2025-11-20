function procesarPedido(nombrePedido: string, tiempo: number): Promise<string> {
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            // Simular fallo aleatorio (opcional)
            const falla = Math.random() < 0.2; // 20% de fallar
            if (falla) {
                reject(`❌ Error en ${nombrePedido}`);
            } else {
                resolve(`✔️ Pedido ${nombrePedido} completado`);
            }
        }, tiempo);
    });
}

const pedido1 = procesarPedido("Pedido 1", 2000);
const pedido2 = procesarPedido("Pedido 2", 1500);
const pedido3 = procesarPedido("Pedido 3", 2500);

Promise.all([pedido1, pedido2, pedido3])
    .then((resultados) => {
        console.log(resultados);  
        console.log("✅ Todos los pedidos han sido completados");
    })
    .catch((error) => {
        console.log("❌ Uno de los pedidos falló:", error);
    });
Promise.allSettled([pedido1, pedido2, pedido3])
    .then((resultados) => {
        resultados.forEach((res, index) => {
            if (res.status === "fulfilled") {
                console.log(`✔️ Pedido ${index + 1} OK:`, res.value);
            } else {
                console.log(`❌ Pedido ${index + 1} FALLÓ:`, res.reason);
            }
        });

        console.log("📌 Procesamiento finalizado (con o sin errores)");
    });
