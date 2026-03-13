const express=require('express');
const user = require('../routes/userRoutes');
const product = require('../routes/productRoutes');
const requisicion = require('../routes/requisicionRoutes');

const config =(app)=>{
    // Parseo de cuerpo de peticiones a ofrmato JSON
    app.use(express.json());

    //Routes
    app.use('/prub/user',user);
    app.use('/prub/product',product);
    app.use('/prub/requisicion',requisicion);

}

module.exports=config;