interface Producto {
    id: number;
    nombre: string;
    cantidad: number;
    categoria: "alimentos" | "tecnología" | "papelería";
}

function tieneBajoStock(producto: Producto): boolean {
    switch (producto.categoria) {
        case "alimentos":
            return producto.cantidad < 20;

        case "tecnología":
            return producto.cantidad < 5;

        case "papelería":
            return producto.cantidad < 50;

        default:
            return false;
    }
}

const productos: Producto[] = [
    { id: 1, nombre: "Manzanas", cantidad: 12, categoria: "alimentos" },
    { id: 2, nombre: "Laptop", cantidad: 3, categoria: "tecnología" },
    { id: 3, nombre: "Cuadernos", cantidad: 60, categoria: "papelería" }
];

productos.forEach(p => {
    console.log(
        `${p.nombre} → Bajo stock: ${tieneBajoStock(p)}`
    );
});
