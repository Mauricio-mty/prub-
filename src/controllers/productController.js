const productsService = require('../services/productRequisicionService');


exports.createProduct=async(req,res)=>{
  try {
    
    const product = await productsService.createProduct(req.body);
    res.status(201).json(prodcut);
  } catch (error) {
    res.status(500).json({});
  }
    
}

exports.updateProduct=async(req,res)=>{
    try {
        const update= await productsService.updateProduct(req.params.id,req.body);
        res.status(200).json(update);
    } catch (error) {
        res.status(500).json({});
    }
}

exports.allProduct=async(req,res)=>{
   try {
    const obtain = await productsService.getAll();
    res.status(200).json(obtain);
   } catch (error) {
    res.status(500).json({});
   } 
}

exports.byIdProduct=async(req,res)=>{
    try {
        const data = await productsService.getById(req.params.id);
        res.status(200).json(data);
        
    } catch (error) {
        res.status(500).json({});
    }
}

exports.deleteProduct=async(req,res)=>{
    try {
        const deletePr = await productsService.deleteProduct(req.params.id);
        res.status(200).json(deletePr);
        
    } catch (error) {
        res.status(500).json({});
    }
}