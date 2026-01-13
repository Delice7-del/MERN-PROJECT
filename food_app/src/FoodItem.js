function FoodItem({ food, addToCart }) {
  return (
    <div>
      <h3>{food.name}</h3>
      <img src={food.image} width="100" />
      <p>{food.description}</p>
      <p>${food.price}</p>
      <button onClick={() => addToCart(food)}>Add to Cart</button>
    </div>
  );
}
