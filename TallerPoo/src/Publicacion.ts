 export class Publicacion {
    titulo: string;
    autor: string;
    año: number;
    disponible: boolean;
    constructor(titulo: string, autor: string, año: number, disponible: boolean){
        this.titulo = titulo;
        this.autor = autor;
        this.año = año;
        this.disponible = disponible;
    }
    
    mostrarInfo(): string {
        return `Info basica: ` + 
        `${this.titulo} ${this.autor} ${this.año} ${this.disponible}`
    }

    prestar(): void{
            this.disponible = false
    }

    devolver(): void{
        this.disponible = true;
    }
}

