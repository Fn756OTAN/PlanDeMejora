type PagoTarjeta = {
    metodo: "tarjeta";
    numeroTarjeta: string;
    cvv: string;
};

type PagoTransferencia = {
    metodo: "transferencia";
    banco: string;
    numeroCuenta: string;
};

type PagoEfectivo = {
    metodo: "efectivo";
};


type Pago = PagoTarjeta | PagoTransferencia | PagoEfectivo;

function validarPago(p: Pago): boolean {
    if (p.metodo === "tarjeta") {
        return (
            p.numeroTarjeta.trim().length > 0 &&
            p.cvv.trim().length > 0
        );
    }

    if (p.metodo === "transferencia") {
        return (
            p.banco.trim().length > 0 &&
            p.numeroCuenta.trim().length > 0
        );
    }

    return true;
}

const pago1: Pago = {
    metodo: "tarjeta",
    numeroTarjeta: "1234567890123456",
    cvv: "777"
};

const pago2: Pago = {
    metodo: "efectivo"
};

const pago3: Pago = {
    metodo: "transferencia",
    banco: "Bancolombia",
    numeroCuenta: "00123456789"
};

console.log(validarPago(pago1)); 
console.log(validarPago(pago2)); 
console.log(validarPago(pago3)); 
