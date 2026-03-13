const {z} = require('zod');

const productDTO=z.object({
    nombre_producto:z.string(),
    cantidad:z.number().int().positive(),
    medida:z.number().positive(),
});


module.exports=productDTO;