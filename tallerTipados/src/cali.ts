interface Calificacion {
    estudianteId: number;
    materia: string;
    categoria: "tareas" | "quices" | "examen";
    nota: number;
}

function promedioPorCategoria(
    calificaciones: Calificacion[],
    estudianteId: number
) {
    const acumulado = {
        tareas: { suma: 0, cantidad: 0 },
        quices: { suma: 0, cantidad: 0 },
        examen: { suma: 0, cantidad: 0 }
    };

    calificaciones.forEach(c => {
        if (c.estudianteId === estudianteId) {
            acumulado[c.categoria].suma += c.nota;
            acumulado[c.categoria].cantidad += 1;
        }
    });

    return {
        tareas:
            acumulado.tareas.cantidad > 0
                ? acumulado.tareas.suma / acumulado.tareas.cantidad
                : 0,
        quices:
            acumulado.quices.cantidad > 0
                ? acumulado.quices.suma / acumulado.quices.cantidad
                : 0,
        examen:
            acumulado.examen.cantidad > 0
                ? acumulado.examen.suma / acumulado.examen.cantidad
                : 0
    };
}
const lista: Calificacion[] = [
    { estudianteId: 1, materia: "Math", categoria: "tareas", nota: 4.0 },
    { estudianteId: 1, materia: "Math", categoria: "tareas", nota: 3.5 },
    { estudianteId: 1, materia: "Math", categoria: "quices", nota: 2.8 },
    { estudianteId: 1, materia: "Math", categoria: "examen", nota: 4.5 },

    { estudianteId: 2, materia: "Math", categoria: "tareas", nota: 5.0 }
];

console.log(promedioPorCategoria(lista, 1));
