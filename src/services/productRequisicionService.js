const schema = require("../schemas/productsRequisicionnSchema");
const requi= require("../schemas/requisicionSchema");
const sequelize = require("../config/db");
const handleError= require("../utils/hanldeError")

const ProductoService = {};

ProductoService.deleteProduct=async(id)=>{
    try {
        const toDelete = await schema.findByPk(id);
        if(!toDelete) throw new Error('Prodcuto no encontrado');
        await toDelete.destroy();
        const dd= toDelete
        return {message:'Prodcuto eliminado',product:dd};
    } catch (error) {
        console.error("Error al eliminar producto",error);
        throw new Error("Error el eliminar producto");
        
    }
}

//create prodcuto in requisicion 
ProductoService.addProduct=async(data)=>{
    
    try{
        const fact = await requi.count({where:{id:data.requisicion_id}})>0?true:false

    if(!fact) throw new Error ('Requisicon no existe');

    const newProdcut= await schema.create(data);
    return newProduct
}catch(error){
    console.error("Error al crear el producto",error);
    throw new Error("Error al obtener crear el producto");
    
}
}

ProductoService.getAll=async()=>{
    try {
        const data= await schema.findll();
        return data;
        
    } catch (error) {
         console.error('Error al obtener los prodcutos',error);
        throw new Error('Error al obtener los productos');
    }
}

ProductoService.getById=async(id)=>{
    try {
        const findProdcut = await schema.findByPk(id);
        if(!findProdcut) handleError('Producto no encontrado','Producto');
        return findProdcut;
        
    } catch (error) {
        handleError(error,'Obtener producto por id');
    }
}


ProductoService.updateProduct=async(id,data)=>{
    try {
        const exist = await schema.findByPk(id);
        if(!exist)handleError('Producto no encontrado','Actualziar producto' );
        await exist.update(data);
        return exist;
    } catch (error) {
         handleError(error,'Actualziar producto' );
    }
}
module.exports=ProductoService;