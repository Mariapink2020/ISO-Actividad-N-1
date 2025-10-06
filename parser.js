// parser
function analizarBody(solicitud) {
    return new Promise((resolve, reject) => {
        let bodyDatos = '';

        solicitud.on('data', (chunk) => {
            bodyDatos += chunk.toString();
        });

        solicitud.on('end', () => {
            try {
                const objetoParseado = JSON.parse(bodyDatos);
                resolve(objetoParseado);
            } catch (error) {
                console.error("Error ", error.message);
                reject(new Error("Error "));
            }
        });

        solicitud.on('error', (error) => {
            reject(error);
        });
    });
}

module.exports = {
    analizarBody
};