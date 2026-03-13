const {z} = require('zod');
const dto = require('./createProduct.dto');

const updateProductDTO = dto.partial();

module.exports=updateProductDTO;