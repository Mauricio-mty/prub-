const {DataTypes}= require('sequelize');
const sequelize = require('../config/db');
const User = require('./userSchema');
const {v4:uuidv4}=require('uuid');
const random = require('../utils/numberFac');


const Requisicion=sequelize.define('requisicion',{
    id:{
        type:DataTypes.UUID,
        allowNull:false,
        defaultValue:uuidv4,
        primaryKey:true
    },
    numero:{
        type:DataTypes.INTEGER,
        allowNull:false,
        defaultValue:random(),
    },
    fecha_entrega:{
        type:DataTypes.DATEONLY,
        allowNull:true,        
    },
    estado:{
        type:DataTypes.ENUM('pendiente','aprobada','rechazada'),
        allowNull:false,
        defaultValue:'pendiente'
    },
    user_id:{
        type:DataTypes.UUID,
        allowNull:false,
        references:{
            model:User,
            key:'id',
        },
    },
});


module.exports = Requisicion