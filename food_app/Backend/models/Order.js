const mongoose= require('mongooose');

const orderSchema= new mongoose.Schema({

  cartItems: Array,
  TotalPrice: Number,
  customerName: String,
  address: String
});

module.exports = mongoose.model('Order', orderSchema);



