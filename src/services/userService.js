const schema =require('../schemas/userSchema');
const sequelize=require('../config/db');

const UserService={}


UserService.createUser=async(data)=>{
    try{
        const user=await schema.create(data);
        return user;

    }catch(error){
        console.error('Error al crear el usuario:',error);
        throw new error('Error al crear el usuario');
    }
}

UserService.getAll=async()=>{
    try {
        const data= await schema.findAll();
        return data;
    } catch (error) {
        console.error('Error al obtener los usuarios:',error);
        throw new Error('Error al obtener los usuarios');
    }
}

UserService.getById=async(id)=>{
    try {
        const data= await schema.findByPk(id);
        if(!data){
            throw new Error('Usuario no encontrado');
        }
        return data;

    } catch (error) {
        console.error('Error al obtener el usuario:',error);
        throw new Error('Error al obtener el usuario');
    }
}

UserService.updateUser=async(id,data)=>{
    try {
        const toUpdate =await schema.findByPk(id);
        if(!toUpdate){
            throw new Error('Usuario no encontrado');
        }
        await toUpdate.update(data);
        return toUpdate;
    } catch (error) {
        console.error('Error al actualizar el usuario:',error);
        throw new Error('Error al actualziar el usuario'); 
    }
}

UserService.deleteUser=async(id)=>{
    try {
        const toDelete = await schema.findByPk(id);
        if(!toDelete)throw new Error('Usuario no encontrado');
        
        const deletedUser = toDelete.get({plain:true});
        await toDelete.destroy();
        return {message:'Usuario eliminado correctamente', deletedUser:deletedUser};
    } catch (error) {
        console.error('Error al eliminar el usuario:',error);
        throw new Error('Error al eliminar el usuario');
        
    }
}

module.exports=UserService;