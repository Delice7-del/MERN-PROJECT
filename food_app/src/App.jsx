import React, { useEffect, useState } from 'react';
import axios from 'axios';

function App() {
  const [foods, setFoods] = useState([]);
  const [cart, setCart] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    axios.get('http://localhost:5000/api/foods') // Make sure your backend is running
      .then((res) => {
        const data = res.data;
        if (Array.isArray(data)) {
          setFoods(data);
        } else if (data.foods && Array.isArray(data.foods)) {
          setFoods(data.foods);
        } else {
          setError('Invalid food data format.');
        }
        setLoading(false);
      })
      .catch((err) => {
        console.error('Error fetching foods:', err);
        setError('Failed to load foods.');
        setLoading(false);
      });
  }, []);

  const addToCart = (food) => {
    setCart([...cart, food]);
  };

  const total = cart.reduce((acc, item) => acc + item.price, 0);

  return (
    <div style={{ padding: "20px", fontFamily: "Arial" }}>
      <h1>🍕 MERN Food App</h1>

      <h2>Menu</h2>

      {loading && <p>Loading...</p>}
      {error && <p style={{ color: "red" }}>{error}</p>}

      {!loading && !error && foods.length === 0 && <p>No foods available.</p>}

      {!loading && !error && foods.map(food => (
        <div key={food._id} style={{ border: "1px solid #ccc", padding: "10px", marginBottom: "10px" }}>
          <h3>{food.name}</h3>
          <p>{food.description}</p>
          {food.image && (
            <img
              src={food.image}
              alt={food.name}
              width="100"
              onError={(e) => { e.target.style.display = 'none'; }}
            />
          )}
          <p><b>${food.price}</b></p>
          <button onClick={() => addToCart(food)}>Add to Cart</button>
        </div>
      ))}

      <h2>🛒 Cart</h2>
      {cart.length === 0 ? (
        <p>Your cart is empty.</p>
      ) : (
        <div>
          {cart.map((item, i) => (
            <p key={i}>{item.name} - ${item.price}</p>
          ))}
          <p><b>Total:</b> ${total.toFixed(2)}</p>
        </div>
      )}
    </div>
  );
}

export default App;
