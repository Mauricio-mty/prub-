const {DataTypes}= require('sequelize');
const sequelize=require('../config/db');
const{v4:uuidv4}=require('uuid');

const User=sequelize.define('users',{
    id:{
        type:DataTypes.UUID,
        allowNull:false,
        defaultValue:uuidv4,
        primaryKey:true
    },
    nombre:{
        type:DataTypes.STRING,
        allowNull:false
    },
    area:{
        type:DataTypes.STRING,
        allowNull:false
    },
    tipo:{
        type:DataTypes.ENUM('planta','oficina','remoto'),
        allowNull:false
    },


})

module.exports = User;