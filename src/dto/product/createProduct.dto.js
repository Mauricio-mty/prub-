const {z} = require('zod');
const {dto} =require('./product.dto');


const createProductDTO= dto.extend({
    requisicio_id:z.string(),
});


module.exports=createProductDTO;