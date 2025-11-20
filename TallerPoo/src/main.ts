
import { Libro } from "./Libro";
import { Revista } from "./Revistas";
import { Lector } from "./Lector";



const libro1 = new Libro(
    "El principito",
    "Antoine de Saint-Exupéry",
    1943,
    true,
    120,
    "Fábula"
);

const libro2 = new Libro(
    "1984",
    "George Orwell",
    1949,
    true,
    328,
    "Distopía"
);

const revista1 = new Revista(
    "National Geographic",
    "Varios",
    2023,
    true,
    215,
    "Septiembre"
);


const lector1 = new Lector("Juan", 1);
const lector2 = new Lector("María", 2);



console.log("\n--- Simulación ---\n");

lector1.prestarPublicaciones(libro1);
lector1.prestarPublicaciones(revista1);
lector1.devolverPublicaciones(libro1);

lector2.prestarPublicaciones(libro2);



console.log("\n--- Información de Publicaciones ---\n");

console.log(libro1.mostrarInfo());
console.log("\n");
console.log(libro2.mostrarInfo());
console.log("\n");
console.log(revista1.mostrarInfo());

console.log("\n--- Historial de Lectores ---\n");

lector1.mostrarHistorial();
console.log("\n");
lector2.mostrarHistorial();
