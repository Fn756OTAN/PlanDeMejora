enum Pettype {
    dog= "DOG", cat = "CAT", dove = "GATO"
}

interface PetInfo {
    name: string;
    type: Pettype;
    age: number;
    breed: string;

}

abstract class pet {
    petinfo: PetInfo;
    energy: number = 100;
    
    constructor(petinfo: PetInfo){
        this.petinfo  = petinfo
    }

    play(minutes: number){
        if(this.energy > 0){
            this.energy -= minutes
            console.log(`El animal ${this.petinfo.name} ha jugado ${minutes} minutos y ha quedado con ${this.energy}` )
        }else {
            console.log(`El animal ${this.petinfo.name} no tiene energia para jugar`);
            
        }
    }
    get info(){
        let message = "Petinfo("
        message += `name=${this.petinfo.name}`
        message += `name=${this.petinfo.age}`
        message += `name=${this.petinfo.type}`
        message += `name=${this.petinfo.breed}`
        message += `name=${this.energy}`
        return  "hola como estas0"
        }
}