import { Usuario } from "./Usuario";
import { Publicacion } from "./Publicacion";


export class Lector implements Usuario {
     nombre: string;
     id: number;
     private historial: string[] = [];

     constructor(nombre: string, id: number){
        this.nombre = nombre;
        this.id = id;
     }
     mostrarHistorial(): void {
      console.log(`HISTORIAL DE ${this.nombre}`);

      if(this.historial.length === 0){
         console.log("aun el usuario no cuenta con un historial");
         return;
      }
      this.historial.forEach((evento) => console.log(". " + evento));
      
     }
    prestarPublicaciones(pub: Publicacion): void {
        if (!pub.disponible) {
            console.log(`⚠ El libro/revista "${pub.titulo}" ya está prestado.`);
            return;
        }

        pub.prestar();
        this.historial.push(`Prestó "${pub.titulo}"`);
    }
      devolverPublicaciones(pub: Publicacion): void {
        if (pub.disponible) {
            console.log(`⚠ "${pub.titulo}" no estaba prestado.`);
            return;
        }

        pub.devolver();
        this.historial.push(`Devolvió "${pub.titulo}"`);
    }
}