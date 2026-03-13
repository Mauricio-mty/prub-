const reqSchema = require('../schemas/requisicionSchema');
const productSchema = require('../schemas/productsRequisicion');
const userSchema = require('../schemas/userSchema');
const sequelize= require('../config/db');
const {getById}=require('../services/userService');
const handleError= require("../utils/hanldeError")

const RequisicionService={}


RequisicionService.createRequisicion=async(data)=>{
    const t = await sequelize.transaction();
    try {
       
        const {user_id,fecha_entrega,estado,productos}= data;
        const requisicion = await reqSchema.create({
            user_id,
            fecha_entrega,
            estado
        },{transaction:t});

        const productosData = productos.map(producto => ({
            ...producto,
            requisicion_id:requisicion.id
        }));
        await productSchema.bulkCreate(productosData,{transaction:t});
        await t.commit();
       return { 
            success: true, 
            message: 'Requisicion creada exitosamente', 
            id: requisicion.id 
        };


    } catch (error) {
        await t.rollback();
        console.error('Error al crear la requisicion:',error);
        throw new Error('Error al crear la requisicion');

    }
}

//Debe listar todas las requsiciones y ademas mostar información del empleado y el listado de productos asociados a cada requisicion
RequisicionService.ListRequisicionDetail=async()=>{
    try {
        const detail= await reqSchema.findAll({
            include:[
                {
                    model:userSchema,
                    as:'user',
                    attributes:['nombre','area','tipo']
                },
                {
                    model:productSchema,
                    as:'products',
                    attributes:['nombre_producto','cantidad','medida']
                }
            ]
        });
        return detail;
    } catch (e) {
        console.error('Error al listar las requisiciones:',e);
        throw new Error('Error al listar las requisiciones');
        
    }
}

RequisicionService.update=async(id,date)=>{
    try {
        const registro = await reqSchema.findByPk(id);
        if(!registro){
            throw new Error('Requisicion no encontrada');
        }
        const updatedRegistro = await registro.update(date);
        return updatedRegistro;

    }
    catch (error) {
        console.error('Error al actualizar la requisicion:',error);
        throw new Error('Error al actualizar la requisicion');
    }
}

RequisicionService.getById=async(id)=>{
    try {
        const exist = await schema.getById(id);
        if(!exist)handleError('Uusario no encontrado','Obtener Requisicion por id');
        return exist
    } catch (error) {
        handleError(error,'Obtener Requisicion por id');
    }
}

RequisicionService.deleteReq=async()=>{

}

module.exports=RequisicionService;