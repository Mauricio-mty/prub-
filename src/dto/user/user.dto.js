const {z}= require('zod');

const userDto=z.object({
    nombre:z.string().min(3,"El nombre debe tener al menos 3 caracteres"),
    area:z.string(),
    tipo:z.enum(['planta','oficina','remoto'])
});


module.exports=userDto;