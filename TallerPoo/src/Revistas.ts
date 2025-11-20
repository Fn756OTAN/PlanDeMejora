import { Publicacion } from "./Publicacion";
export class Revista extends Publicacion{
    numeroEdicion: number;
    mesPublicacion: string;

    constructor(titulo: string, autor: string, año: number, disponible: boolean, numeroEdicion: number, mesPublicacion: string){
        super(titulo, autor, año, disponible);
        this.numeroEdicion = numeroEdicion;
        this.mesPublicacion = mesPublicacion;
    }

    override mostrarInfo(): string {
        return  `Info basica: ` + 
        `${this.titulo} ${this.autor} ${this.año} ${this.disponible}` +
        `Info basica de revista: ${this.numeroEdicion} y ${this.mesPublicacion}`
    }
}