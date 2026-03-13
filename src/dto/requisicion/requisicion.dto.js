const {z}= require('zod');

const requisicionDTO=z.object({
   // numero:z.number().int().positive(),
    fecha_entrega:z.string()
        .refine((date) => !isNaN(Date.parse(date)),"Fecha no válida, debe ser una cadena de texto con formato de fecha"),
    //estado:z.enum(['pendiente','aprobada','rechazada']),
    user_id:z.string()    
});

module.exports=requisicionDTO;