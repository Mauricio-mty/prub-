const {z} = require('zod');

//BUscar y repsaar que hace .pick en zod 

const updateStateSchema = z.object({
    estado:z.enum(['pendiente','aprobada','rechazada'])
});



module.exports = updateStateSchema;

