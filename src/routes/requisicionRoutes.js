const express = require('express');
const router = express.Router();
const controller = require('../controllers/requisicionController');
const validate = require('../middleware/validate');
const createRequisicionDTO = require('../dto/requisicion/createRequisicion.dto');
const updateStateDTO = require('../dto/requisicion/updateState');


router.post('/', validate(createRequisicionDTO), controller.createRequisicion);
router.put('/:id/estado', validate(updateStateDTO),controller.UpdateSate);
router.get('/detail',controller.ListRequisicionDetail);
module.exports = router;