import { constants } from "node:buffer";

const usuarios: Array<string> =[];
usuarios[0] = "USUARIO1";
usuarios[1] = "USUARIO2";
usuarios[2] = "USUARIO3";
usuarios[3] = "USUARIO4";
usuarios[4] ="USUARIO5";

const publicaciones: Array<string> = [];

publicaciones[0] = "USUARIO1 PUBLICO UNA FOTO DE UN GATITO";
publicaciones[1] = "USUARIO2 PUBLICO UNA FRASE";
publicaciones[2] = "USUARIO3 PUBLICO UNA FOTO DE SU PISCINA";
publicaciones[3] = "USUARIO4 PUBLICO UNA  IMAGEN MOTIVADORA";
publicaciones[4] = "USUARIO5 PUBLICO UNA HISTORIA MOTIVADORA";


function getUsers(): Promise<string> {
    return new Promise((resolve) => 
    setTimeout(()=> {
        console.log("Usuarios cargados", usuarios);
        resolve("Usuarios cargados correctamente")
        
    }, 2000))
}

function getPost(): Promise<string>{
    return new Promise ((resolve) => 
    setTimeout(() => {
        console.log("Publicaciones Cargadas", publicaciones);
        resolve(`PUBLICACIONES CARGADAS CORRECTAMENTE`)
        
    }, 3000))
}


const promesas = [getUsers(), getPost()];
Promise.all(promesas)

.then((resolve) => {
    console.log("TODO A CARGADO CORRECTAMENTE");
    console.log(resolve); 
}
)
.catch((err) => console.log(err));

/*
async function callPromesa () {
    try {

         console.log(1)

         return 'hola'
        const resultUsers = await getPost() // sugar sintax 
        console.log('resultUsers',resultUsers)
        console.log(2)
    } catch (error) {
        console.log('err', error);
        
    }
   
}

callPromesa()
*/

async function callPromesa () {
    try {

         console.log(1)
        const resultPublicaciones = await getUsers();
        const resultUsers = await getPost() // sugar sintax 
        console.log('resultUsers',resultUsers)
        console.log(`resultPublicaciones`, resultPublicaciones);
        console.log(2)
        
    } catch (error) {
        console.log('err', error);
        
    }
   
}

callPromesa()