import { useContext } from "react";
import { CartContext } from "../context/Cartcontext";
import { useNavigate } from "react-router-dom";
import "./Cart.css";

function Cart() {
  const { 
    cart, 
    removeFromCart, 
    totalAmount,
    increaseQuantity,
    decreaseQuantity
  } = useContext(CartContext);
  
  const navigate = useNavigate();

  const handleCheckout = () => {
    if (cart.length === 0) {
      alert("Cart is empty!");
      return;
    }
    navigate("/checkout");
  };

  if (cart.length === 0) {
    return (
      <div className="cart-empty">
        <div className="empty-icon">🛒</div>
        <h2>Your cart is empty</h2>
        <p>Add some items to get started!</p>
        <button className="btn-primary" onClick={() => navigate("/")}>
          Continue Shopping
        </button>
      </div>
    );
  }

  return (
    <div className="cart-page">
      <div className="cart-header">
        <h2>Your Cart</h2>
        <span className="item-count">{cart.length} items</span>
      </div>

      <div className="cart-items">
        {cart.map(item => (
          <div key={item._id} className="cart-item">
            <img src={item.itemImage} alt={item.itemName} className="item-image" />
            
            <div className="item-details">
              <h4 className="item-name">{item.itemName}</h4>
              <p className="item-price">₹{item.itemPrice}</p>
              
              <div className="quantity-controls">
                <button 
                  className="qty-btn"
                  onClick={() => decreaseQuantity(item._id)}
                >
                  −
                </button>
                <span className="quantity">{item.quantity}</span>
                <button 
                  className="qty-btn"
                  onClick={() => increaseQuantity(item._id)}
                >
                  +
                </button>
              </div>
              
              <p className="item-total">
                Subtotal: ₹{item.itemPrice * item.quantity}
              </p>
            </div>

            <button 
              className="remove-btn"
              onClick={() => removeFromCart(item._id)}
            >
              🗑️
            </button>
          </div>
        ))}
      </div>

      {/* ✅ STICKY BOTTOM CHECKOUT */}
      <div className="cart-footer">
        <div className="total-section">
          <span className="total-label">Total Amount</span>
          <span className="total-amount">₹{totalAmount}</span>
        </div>
        <button className="checkout-btn" onClick={handleCheckout}>
          Proceed to Checkout
        </button>
      </div>
    </div>
  );
}

export default Cart;