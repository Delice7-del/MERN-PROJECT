const expess= require('express');

const router= express.Router();
const Food= require('../models/Food');

app.get('/', async (req,res) =>{

  const foods= await Food.find();
  res.send(foods);
});

app.post('/', async (req,res) =>{
  const food= new Food();
  await food.save();
  res.send(Food);
  
});

module.exports= router;
