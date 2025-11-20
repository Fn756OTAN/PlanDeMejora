interface Usuario {
    nombre: string;
    edad: number;
    activo: boolean;
    rol: "admin" | "editor" | "visitante";
}

function filtrarUsuarios(usuarios: Usuario[]): Usuario[] {
    return usuarios.filter(u =>
        u.edad >= 18 &&
        u.activo === true &&
        u.rol !== "visitante"
    );
}

const listaUsuarios: Usuario[] = [
    { nombre: "Juan", edad: 20, activo: true, rol: "admin" },
    { nombre: "Ana", edad: 17, activo: true, rol: "editor" },
    { nombre: "Pedro", edad: 25, activo: false, rol: "editor" },
    { nombre: "Luisa", edad: 30, activo: true, rol: "visitante" },
    { nombre: "Laura", edad: 22, activo: true, rol: "editor" }
];

console.log(filtrarUsuarios(listaUsuarios));

[
  { nombre: "Juan", edad: 20, activo: true, rol: "admin" },
  { nombre: "Laura", edad: 22, activo: true, rol: "editor" }
]
