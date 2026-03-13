const {z} = requiere('zod');
const {dto} = require('./requisicion.dto');

const updateRequisicionDTO = dto.partial();

module.exports=updateRequisicionDTO;
