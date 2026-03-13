const userService = require('../services/userService');
const {ListUserResponse}= require('../dto/user/listUserResponse.dto');



//Create nes User
exports.createUser=async(req,res) =>{
    try{
        const user=await userService.createUser(req.body);
        return res.status(201).json(user);
    }catch(error){
        res.status(500).json({message:"Error al crear el usuario",error:error.message});
    }
};

//List all Users
exports.allUsers=async(req,res)=>{
    try {
        const resulta = await userService.getAll();
        //Filtradod e datos con .parse() o .safeParse()
        const cleanData=ListUserResponse.parse(resulta);
        return res.status(200).json(cleanData);
    } catch (error) {
        res.status(500).json({message:"Error al obtener los usuarios",error:error.message});
    }
};


//Search One by id
exports.getUserById=async(req,res)=>{
            try {
                const{id}=req.params;
                const result = await userService.getById(id);
                return res.status(200).json(result); 
            } catch (e) {
                res.status(500).json({message:"Error al obtener  user",error:e.message});  
            };
};

//Updat
exports.updateUser=async(req,res)=>{
    try {
        const{id}=req.params;
        const result = await userService.updateUser(id,req.body);
        return res.status(200).json(result);
        
    } catch (error) {
        res.status(500).json({message:"Error al actualizar",error:error.message});
    }
}


//Delete
exports.deleteUser=async(req,res)=>{
    try {
        const deleted = await userService.deleteUser(req.params.id);
        res.status(204).json(deleted);

        
    } catch (error) {
        res.status(500).json({message:"Error al eliminar",error:error.message});
    }
}