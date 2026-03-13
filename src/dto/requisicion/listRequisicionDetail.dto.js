const {z}=require('zod');
const userDto=require('../user/user.dto');
const  productDTO  = require('../product/product.dto');

const requisicionDetailDTO=z.object({
    numero:z.number().int().positive(),
    fecha_entrega:z.string().refine((date) => !isNaN(Date.parse(date)), {
        message: "Invalid date format. Expected a valid date string.",
    }),
    estado:z.enum(['pendiente','aprobada','rechazada']),
    user:userDto,
    products: z.array(productDTO)
});


// export an array of detail objects for list endpoints
module.exports=z.array(requisicionDetailDTO)
