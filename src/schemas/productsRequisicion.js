const {DataTypes}= require('sequelize');
const sequelize=require('../config/db');
const{v4:uuidv4}=require('uuid');
const Requisicion = require('./requisicionSchema');


const products=sequelize.define('products',{
    id:{
        type:DataTypes.UUID,
        allowNull:false,
        defaultValue:uuidv4,
        primaryKey:true

    },
    requisicion_id:{
        type:DataTypes.UUID,
        allowNull:false,
        references:{
            model:Requisicion,
            key:'id',
        },

    },
    nombre_producto:{
        type:DataTypes.STRING,
        allowNull:false,
    },
    cantidad:{
        type:DataTypes.INTEGER,
        allowNull:false,
        validate:{
            isInt:true,
            gt:0
        }
    },
    medida:{
        type:DataTypes.FLOAT(12,10),
        allowNull:false,
        valdiate:{
            isFloat:true,
            gt:0
        },
    },
})


module.exports=products;