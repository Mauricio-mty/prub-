const {z} = require('zod');

//Schema  DE RESPUESTA  dto

const userResponse=z.object({
    id:z.string(),
    nombre:z.string(),
    tipo:z.enum(['planta','oficina','remoto'])

});

//Array de schemas de tipo userResponse
const ListUserResponse=z.array(userResponse);

module.exports={userResponse,ListUserResponse};