const express= require('express');
const mongoose= require('mongoose');
const cors= require('cors');
require('dotenv').config();

const foodRoutes= require('./routes/foodRoutes');
const orderRoutes= require('./routes/orderRoute');

const app= express();
app.use(express.json());
app.use(cors());

mongoose.connect(process.env.MONGO_URI)
  .then(() => console.log("Mongo connected successfully"))

  .catch(error => console.log('Mongo connection failed', error))

  app.use('api/foods', foodRoutes);
  app.use('api/orders', orderRoutes);

  const PORT= 5000;

  app.listen(PORT , () => {
    console.log('Server is running on port 5000');
  });

