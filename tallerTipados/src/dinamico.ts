interface CampoFormulario {
    nombre: string;
    tipo: "texto" | "numero" | "email";
    valor: string | number;
}

function validarCampos(campos: CampoFormulario[]): string[] {
    const invalidos: string[] = [];

    campos.forEach(campo => {
        if (campo.tipo === "texto") {
            if (typeof campo.valor !== "string" || campo.valor.trim() === "") {
                invalidos.push(campo.nombre);
            }
        }

        else if (campo.tipo === "numero") {
            if (typeof campo.valor !== "number" || isNaN(campo.valor)) {
                invalidos.push(campo.nombre);
            }
        }

        else if (campo.tipo === "email") {
            if (typeof campo.valor !== "string" || !campo.valor.includes("@") || !campo.valor.includes(".")) {
                invalidos.push(campo.nombre);
            }
        }
    });

    return invalidos;
}

const formulario: CampoFormulario[] = [
    { nombre: "usuario", tipo: "texto", valor: "Juan" },
    { nombre: "edad", tipo: "numero", valor: 25 },
    { nombre: "correo", tipo: "email", valor: "correo_invalido" },
    { nombre: "comentario", tipo: "texto", valor: "" }
];

console.log(validarCampos(formulario));
