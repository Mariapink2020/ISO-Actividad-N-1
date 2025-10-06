
const http = require('http');
const { analizarBody } = require('./parser'); 

const PORT = 3000;

let numeroA = 0;
let numeroB = 1;

function numeroV() {
    return Math.floor(Math.random() * 100) + 1;
}

function fibonacci() {
    if (numeroA === 0 && numeroB === 1) {
        
        const resultado = numeroA;
        
        const siguiente = numeroA + numeroB;
        numeroA = numeroB;
        numeroB = siguiente;
        return resultado;
    }

    const siguienteFib = numeroA;
    const temporal = numeroA + numeroB;
    numeroA = numeroB;
    numeroB = temporal;
    return siguienteFib;
}

const servidor = http.createServer(async (solicitud, respuesta) => {
    
    const metodo = solicitud.method;

    let objetoRespuesta = {
        mensaje: `respuesta ${metodo}`,
        momento: new Date().toISOString()
    };
    
    let datosBody = null; 

    if (metodo === 'POST' || metodo === 'PUT') {
        try {
            datosBody = await analizarBody(solicitud);
            objetoRespuesta.datosRecibidos = datosBody; 
        } catch (error) {
            respuesta.writeHead(400, { 'C': 'json' });
            return respuesta.end(JSON.stringify({ error: error.message }));
        }
    }
    
    switch (metodo) {
        case 'GET':
            objetoRespuesta.datos = {
                tipoMensaje: "GET datos",
                info: "Informacion "
            };
            break;
        case 'POST':
            objetoRespuesta.datos = {
                tipoMensaje: "POST datos",
                estado: `${JSON.stringify(datosBody)}`
            };
            break;
        case 'PUT':
            objetoRespuesta.datos = {
                tipoMensaje: "PUT datos",
                estado: `${JSON.stringify(datosBody)}`
            };
            break;
        case 'DELETE':
            objetoRespuesta.datos = {
                tipoMensaje: "DELETE datos",
                estado: "Recurso "
            };
            break;
        default:
            objetoRespuesta.datos = {
                tipoMensaje: "Otro metodo",
                estado: "Metodo no"
            };
            break;
    }
    
    const numeroAleatorio = numeroV();
    objetoRespuesta.numeroAleatorio = numeroAleatorio;

    const numeroFibonacci = fibonacci();
    objetoRespuesta.siguienteFibonacci = numeroFibonacci;

    respuesta.writeHead(200, { 'C': 'json' });
    respuesta.end(JSON.stringify(objetoRespuesta));
});

servidor.listen(PORT, () => {
    console.log(`http://localhost:${PORT}`);
});