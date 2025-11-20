type CambioUsuario = {
    tipo: "nombre" | "correo" | "contraseña";
    valorAnterior: string;
    valorNuevo: string;
};


function resumenCambios(cambios: CambioUsuario[]) {
    const resumen = {
        nombre: 0,
        correo: 0,
        contraseña: 0
    };

    cambios.forEach(c => {
        resumen[c.tipo] += 1;
    });

    return resumen;
}

const historial: CambioUsuario[] = [
    { tipo: "nombre", valorAnterior: "Juan", valorNuevo: "Juan Esteban" },
    { tipo: "correo", valorAnterior: "test@mail.com", valorNuevo: "nuevo@mail.com" },
    { tipo: "contraseña", valorAnterior: "1234", valorNuevo: "abcd" },
    { tipo: "correo", valorAnterior: "nuevo@mail.com", valorNuevo: "final@mail.com" }
];

console.log(resumenCambios(historial));
