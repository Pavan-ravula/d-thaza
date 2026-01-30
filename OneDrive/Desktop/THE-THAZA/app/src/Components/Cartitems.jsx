import React from "react";
import { useCart } from "../CartContext";
import { useNavigate } from "react-router-dom";
import "./Cartitems.css";
// import { startPayment } from "../Razorpay";

const Cartitems = () => {
  const { cart, removeFromCart, updateQuantity } = useCart();
  const navigate = useNavigate();

  if (cart.length === 0) return <h2>Your cart is empty</h2>;

  const totalAmount = cart.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );

  return (
    <div className="cart-page">
      <h2>Your Cart</h2>

      {cart.map((item) => (
        <div className="cart-item" key={item._id}>
          <img src={item.image} alt={item.name} />

          <div className="cart-details">
            <h4>{item.name}</h4>
            <p>₹{item.price}</p>
          </div>

          <div className="cart-qty">
            <button
              onClick={() =>
                updateQuantity(item._id, Math.max(1, item.quantity - 1))
              }
            >
              -
            </button>

            <span>{item.quantity}</span>

            <button
              onClick={() =>
                updateQuantity(item._id, item.quantity + 1)
              }
            >
              +
            </button>
          </div>

          <button
            className="remove-btn"
            onClick={() => removeFromCart(item._id)}
          >
            Remove
          </button>
        </div>
      ))}

      {/* CART SUMMARY */}
      <div className="cart-summary">
        <h3>Total Amount: ₹{totalAmount}</h3>

        <button
          className="buy-btn"
          onClick={() => navigate("/address")}
        >
          Buy Now
        </button>
      </div>
    </div>
  );
};

export default Cartitems;
