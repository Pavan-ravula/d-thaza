import React, { useEffect, useState } from "react";
import "./Categoriesitems.css";
import { useParams } from "react-router-dom";
import { useCart } from "../CartContext";

const Categoriesitems = () => {
  const { category } = useParams();
  const { addToCart } = useCart();

  const [items, setitems] = useState([]);
  const [loading, setloading] = useState(true);

  useEffect(() => {
    fetch("http://localhost:5300/api/items")
      .then((res) => res.json())
      .then((data) => {
        const filtereditems = data.filter(
          (item) => item.category === category
        );
        setitems(filtereditems);
        setloading(false);
      });
  }, [category]);

  if (loading) return <h2>Loading...</h2>;

  return (
    <div className="category-page">
      <h2>{category.toUpperCase()}</h2>

      <div className="items-grid">
        {items.map((item) => (
          <div className="item-card" key={item._id}>
            <img src={item.image} alt={item.name} />
            <h3>{item.name}</h3>
            <p>₹ {item.price}</p>
            <p>Quantity: {item.quantity}</p>

            <button onClick={() => addToCart(item)}>
              Add To Cart
            </button>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Categoriesitems;
