const requisicionService = require('../services/requisicionService');
const ListRequisicionDetailResponse= require('../dto/requisicion/listRequisicionDetail.dto');
//Create requisicion and detail products
exports.createRequisicion=async(req,res) =>{
    try {
        const requisicion=await requisicionService.createRequisicion(req.body);
        res.status(201).json(requisicion);
    } catch (error) {
            res.status(500).json({message:"Error al crear la requisicion",error:error.message});

    }

}

//Updata state
exports.UpdateSate= async(req,res)=>{
    try {
        const estado = req.body;
        //console.log(req.body)
        const updatedRequisicion = await requisicionService.update(req.params.id,estado);
        res.status(200).json(updatedRequisicion);
    } catch (error) {
        res.status(500).json({message:"Error al actualizar el estado de la requisicion",error:error.message});
    }
}

exports.ListRequisicionDetail=async(req,res)=>{
    try {
        const detail= await requisicionService.ListRequisicionDetail();
        const cleanData=ListRequisicionDetailResponse.parse(detail);
        res.status(200).json(cleanData);
    } catch (e) {
        res.status(500).json({message:"Error al listar las requisiciones",error:e.message});
    }       
};

