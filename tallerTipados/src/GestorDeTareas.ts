type Estado = "PENDIENTE" | "FINALIZADO" | "PROGRESO";

interface Tareas{
    id:  number;
    descripcion: string;
    estado: Estado;
    
}



let tareas: Array<Tareas> = [
     {id: 23, descripcion: "perro", estado: "FINALIZADO"},
     {id: 21, descripcion: "sacar la basura", estado: "PENDIENTE" }

]


function ListaTareas(){
    const des: Tareas[] = [];
    for (let i = 0; i < tareas.length; i++) {
        const element = tareas[i];
        if (element.estado == "PENDIENTE" && "PROGRESO") {
            des.push(element);
            console.log("Las Actividades que estan en progreso y pendientes son");
            console.log(des);
            return des;
        }
    }
}

ListaTareas();






