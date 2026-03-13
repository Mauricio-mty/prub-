const {z} = require('zod');
const dto = require("./requisicion.dto");
const productDTO=require('../product/product.dto');

const createRequisicionDTO = dto.extend({
    productos:z.array(productDTO)
});

module.exports=createRequisicionDTO;