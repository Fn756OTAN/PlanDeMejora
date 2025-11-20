type EmailNotification = {
    tipo: "email";
    correo: string;
    asunto: string;
    mensaje: string;
};

type SMSNotification = {
    tipo: "sms";
    numero: string;
    texto: string;
};

type PushNotification = {
    tipo: "push";
    deviceId: string;
    titulo: string;
    cuerpo: string;
};

type Notificacion = EmailNotification | SMSNotification | PushNotification; 
function enviarNotificacion(n: Notificacion) {
    if (n.tipo === "email") {
        console.log(`📧 Enviando email a ${n.correo}`);
        console.log(`Asunto: ${n.asunto}`);
        console.log(`Mensaje: ${n.mensaje}`);
    } 
    else if (n.tipo === "sms") {
        console.log(`📱 Enviando SMS al número ${n.numero}`);
        console.log(`Texto: ${n.texto}`);
    } 
    else {
        // TypeScript sabe que aquí n es PushNotification
        console.log(`🔔 Enviando push al dispositivo ${n.deviceId}`);
        console.log(`Título: ${n.titulo}`);
        console.log(`Cuerpo: ${n.cuerpo}`);
    }
}

const email: EmailNotification = {
    tipo: "email",
    correo: "usuario@test.com",
    asunto: "Hola",
    mensaje: "Bienvenido!"
};

const sms: SMSNotification = {
    tipo: "sms",
    numero: "3001234567",
    texto: "Tu código es 1234"
};

const push: PushNotification = {
    tipo: "push",
    deviceId: "ABC123XYZ",
    titulo: "Alerta",
    cuerpo: "Tienes un mensaje nuevo"
};

enviarNotificacion(email);
enviarNotificacion(sms);
enviarNotificacion(push);