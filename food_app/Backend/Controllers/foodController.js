const Food = require('../models/Food');


const getFoods= async (req,res) => {
  try{
    const foods= await Food.find();
    res.status(200).json(foods);
  }
  catch{
    res.status(500).json({message: 'Error fetching foods'});

  }
};

const getFoodsById= async (req,res) => {
  try{
    const food= await Food.findById(req.params.id);
    if(!food){
      res.send(404).json({message: 'Food not found'});

    }
    res.status(200).json(food);
    
  }
  catch{
    res.status(500).json({message: 'Error fetching food'});
  }
}

const updateFoodsById= async (req,res) => {
  const {name,price,description,image,category}= req.body;
  try{
    const food= await Food.findByIdAndUpdate(req.params.id);
    if(!food){
      res.status(404).json({message: 'Food not found'});

    }
    food.name= name || food.name;
    food.price= price || food.price;
     food.destination= destination || food.destination;;
      food.imageUrl= imageUrl || food.imageUrl;

      const updateFoodsById= await food.save();
      res.status(200).json(updateFoodsById);
      
  }
  catch{
    res.status(500).json({message: 'Error updating food'});
  }
}

const deleteFood= async (req,res) => {
  try{
    const food= await Food.findByIdAndDelete(req.params.id);
    if(!food){
      res.status(404).json({message: 'Food not found'});

    }
    res.status(200).json({message: 'Food deleted successfully'});

  }
  catch{
    res.status(500).json({message: 'Error deleting food'});
  }
}

const addFood = async (req, res) => {
  const { name, price, description, imageUrl } = req.body;

  if (!name || !price || !description) {
    return res.status(400).json({ message: 'Name, price, and description are required' });
  }

  try {
    const newFood = new Food({
      name,
      price,
      description,
      imageUrl: imageUrl || '' 
    });

    await newFood.save();
    res.status(201).json(newFood);
  } catch (error) {
    res.status(500).json({ message: 'Failed to add food', error: error.message });
  }
};
