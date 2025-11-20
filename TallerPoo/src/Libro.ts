import { Publicacion } from "./Publicacion";

export class Libro extends Publicacion{
    paginas: number;
    genero: string;

    constructor(titulo: string, autor: string, año: number, disponible: boolean, paginas: number, genero: string){
        super(titulo, autor, año, disponible);
        this.paginas = paginas;
        this.genero = genero;
    }
    
    override mostrarInfo(): string {
        return `Info basica: ` + 
        `${this.titulo} ${this.autor} ${this.año} ${this.disponible} Info Basica del libro` +
        `${this.paginas} ${this.genero}`
    }
}