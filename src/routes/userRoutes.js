const express=require('express');
const router=express.Router();
const controller=require('../controllers/userController');
const createUserDTO=require('../dto/user/createUser.dto');
const updateUserDTO=require('../dto/user/updateUser.dto');
const validate=require('../middleware/validate');

router.get('/',controller.allUsers);
router.post('/',validate(createUserDTO),controller.createUser);
router.get('/:id',controller.getUserById);
router.put('/:id',validate(updateUserDTO),controller.updateUser);
router.delete('/:id',controller.deleteUser);



module.exports=router;
