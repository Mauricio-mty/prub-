const express = require('express');
const router=express.Router();
const controller=require('../controllers/productController');
const validate=require('../middleware/validate');
const updateDTO= require('../dto/product/updateProduct.dto');

router.get('/',controller.allProducts); 
router.post('/',controller.createProduct);
router.put('/:id',validate(updateDTO),controller.updateProduct);
router.get('/:id',controller.byIdProduct);
router.delete('/:id',controller.deleteProduct);


module.exports=router;