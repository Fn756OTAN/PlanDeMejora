type Unidad = "cm" | "m" | "km" | "in" | "ft";

function aMetros(valor: number, unidad: Unidad): number {
    switch (unidad) {
        case "cm": return valor * 0.01;
        case "m": return valor;
        case "km": return valor * 1000;
        case "in": return valor * 0.0254;
        case "ft": return valor * 0.3048;
    }
}

function desdeMetros(valor: number, unidad: Unidad): number {
    switch (unidad) {
        case "cm": return valor / 0.01;
        case "m": return valor;
        case "km": return valor / 1000;
        case "in": return valor / 0.0254;
        case "ft": return valor / 0.3048;
    }
}


function convertir(valor: number, desde: Unidad, hasta: Unidad): number {
    if (valor < 0) {
        throw new Error("El valor no puede ser negativo.");
    }

    const metros = aMetros(valor, desde);
    return desdeMetros(metros, hasta);
}


console.log(convertir(100, "cm", "m"));    
console.log(convertir(2, "km", "m"));      
console.log(convertir(10, "in", "cm"));    
console.log(convertir(3, "ft", "m"));
