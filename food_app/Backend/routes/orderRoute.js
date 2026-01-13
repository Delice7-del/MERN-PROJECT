const  express= require('express');
const router= express.Router();
const Order= require('../models/Order');



app.post('/', async (req,res) => {
  const order= new Order (req.body);
  await order.save();
  res.send(order);
});

module.exports= router;
