type Transaccion = {
        monto: number;
        tipo: "INGRESO" | "EGRESO"
        categoria: string;
}

const movimientos: Transaccion[] = [
    {monto: 1000, tipo: "EGRESO", categoria: "salario"},
    {monto: 2000, tipo: "EGRESO", categoria: "salario"},
    {monto: 3000, tipo: "EGRESO", categoria: "salario"},
]

function suma(transacciones: Transaccion[]){
    let acumulado = {INGRESO: 0, EGRESO:0};
    transacciones.forEach(t => acumulado[t.tipo] += t.monto)
    return acumulado;   
}

console.log(suma(movimientos));
