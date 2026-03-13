const {z} =require('zod');
const dto= require('./user.dto');

const updateUserDTO= dto.partial();

module.exports=updateUserDTO;


