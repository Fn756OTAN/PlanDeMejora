// Enum para tipos de combustible
enum FuelType {
    Gasolina = "Gasolina",
    Diésel = "Diésel",
    Eléctrico = "Eléctrico"
}

// Interfaz para info básica de vehículo
interface VehicleInfo {
    marca: string;
    modelo: string;
    año: number;
    fuelType: FuelType;
}

// Clase base abstracta para vehículos
abstract class Vehicle {
    protected info: VehicleInfo; // Datos del vehículo
    protected kilometers: number = 0; // Kilómetros recorridos, inicia en 0

    constructor(info: VehicleInfo) {
        this.info = info; // Asigna la info pasada
    }

    // Métodos abstractos, se implementan en subclases
    abstract start(): void;
    abstract stop(): void;

    // Método para conducir: aumenta kilómetros y muestra mensaje
    drive(distance: number): void {
        this.kilometers += distance;
        console.log(`El vehículo ${this.info.marca} ${this.info.modelo} ha recorrido ${distance} km. Total: ${this.kilometers} km.`);
    }

    // Método para obtener info del vehículo como string
    getInfo(): string {
        return `Marca: ${this.info.marca}, Modelo: ${this.info.modelo}, Año: ${this.info.año}, Combustible: ${this.info.fuelType}, Kilómetros recorridos: ${this.kilometers}`;
    }
}

// Clase Car, hereda de Vehicle
class Car extends Vehicle {
    constructor(info: VehicleInfo) {
        super(info); // Llama al constructor padre
    }

    // Implementa start con mensaje para carro
    start(): void {
        console.log(`El carro ${this.info.marca} ${this.info.modelo} ha sido encendido.`);
    }

    // Implementa stop con mensaje para carro
    stop(): void {
        console.log(`El carro ${this.info.marca} ${this.info.modelo} ha sido apagado.`);
    }
}

// Clase Truck, hereda de Vehicle
class Truck extends Vehicle {
    constructor(info: VehicleInfo) {
        super(info); // Llama al constructor padre
    }

    // Implementa start con mensaje para camión
    start(): void {
        console.log(`El camión ${this.info.marca} ${this.info.modelo} ha sido encendido.`);
    }

    // Implementa stop con mensaje para camión
    stop(): void {
        console.log(`El camión ${this.info.marca} ${this.info.modelo} ha sido apagado.`);
    }

    // Método extra para cargar carga
    loadCargo(weight: number): void {
        console.log(`El camión ${this.info.marca} ${this.info.modelo} ha cargado ${weight} kg de carga.`);
    }
}

// Función asíncrona para simular viaje
async function simulateTrip(vehicle: Vehicle, distance: number, time: number): Promise<void> {
    // Mensaje de inicio
    console.log(`Iniciando viaje con el vehículo ${vehicle.getInfo().split(',')[0].split(': ')[1]} ${vehicle.getInfo().split(',')[1].split(': ')[1]}.`);
    vehicle.start(); // Enciende el vehículo
    await new Promise(resolve => setTimeout(resolve, time)); // Espera el tiempo dado
    vehicle.drive(distance); // Conduce la distancia
    vehicle.stop(); // Apaga el vehículo
    // Mensaje de fin
    console.log(`El viaje con el ${vehicle instanceof Car ? 'carro' : 'camión'} ${vehicle.getInfo().split(',')[0].split(': ')[1]} ${vehicle.getInfo().split(',')[1].split(': ')[1]} ha finalizado después de recorrer ${distance} km.`);
}

// Crea un carro de ejemplo
const car = new Car({
    marca: "Toyota",
    modelo: "Corolla",
    año: 2020,
    fuelType: FuelType.Gasolina
});

// Crea un camión de ejemplo
const truck = new Truck({
    marca: "Volvo",
    modelo: "FH",
    año: 2018,
    fuelType: FuelType.Diésel
});

// Ejecuta simulaciones secuenciales
(async () => {
    await simulateTrip(car, 100, 2000);
    await simulateTrip(truck, 120, 3000); 
})();

// Interfaz para características eléctricas
interface ElectricFeatures {
    chargeBattery(): void; // Método para cargar batería
}

// Clase ElectricCar, hereda de Car e implementa ElectricFeatures
class ElectricCar extends Car implements ElectricFeatures {
    private batteryLevel: number = 0; // Nivel de batería, inicia en 0

    constructor(info: VehicleInfo) {
        super(info); // Llama al constructor de Car
    }

    // Implementa carga de batería
    chargeBattery(): void {
        this.batteryLevel = 100; // Carga a 100%
        console.log(`El carro eléctrico ${this.info.marca} ${this.info.modelo} ha cargado la batería al ${this.batteryLevel}%.`);
    }
}

// Crea un carro eléctrico
const electricCar = new ElectricCar({
    marca: "Tesla",
    modelo: "Model 3",
    año: 2022,
    fuelType: FuelType.Eléctrico
});

// Llama a cargar batería
electricCar.chargeBattery();
