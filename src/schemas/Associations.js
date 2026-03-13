const user = require('./userSchema');
const requisicion = require('./requisicionSchema');
const products = require('./productsRequisicion');

//Associations

//User & Requisicion
user.hasMany(requisicion,{foreignKey:"user_id"});
requisicion.belongsTo(user,{foreignKey:"user_id"});


//Requisicion & Products
requisicion.hasMany(products,{foreignKey:"requisicion_id"});
products.belongsTo(requisicion,{foreignKey:"requisicion_id"});


module.exports={user,requisicion,products};