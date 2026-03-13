const factura = () => {
  const shortDate = Date.now().toString().slice(-6); // Últimos 6 dígitos del tiempo
  const random = Math.floor(Math.random() * 100);    // Número 0-99
  return `${shortDate}${random}`;
}



module.exports=factura