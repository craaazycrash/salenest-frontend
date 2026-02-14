import { useContext, useState } from "react";
import { CartContext } from "../context/Cartcontext";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import "./Checkout.css";

function Checkout() {
  const { cart, totalAmount, clearCart } = useContext(CartContext);
  const navigate = useNavigate();
  
  const [paymentMethod, setPaymentMethod] = useState("");
  const [isProcessing, setIsProcessing] = useState(false);

  const handlePayment = async () => {
    if (!paymentMethod) {
      alert("Please select a payment method");
      return;
    }

    setIsProcessing(true);

    try {
      // ✅ Save sale to backend
      const response = await axios.post("http://localhost:10000/sales", {
        items: cart,
        totalAmount,
        paymentMethod
      });

      if (response.data) {
        // ✅ Clear cart ONLY after successful save
        clearCart();
        
        // ✅ Navigate to success page with sale data
        navigate("/success", { 
          state: { 
            saleId: response.data._id,
            items: cart,
            totalAmount,
            paymentMethod,
            date: new Date()
          } 
        });
      }
    } catch (error) {
      console.error("Payment failed:", error);
      alert("Failed to process payment. Please try again.");
      setIsProcessing(false);
    }
  };

  if (cart.length === 0) {
    navigate("/cart");
    return null;
  }

  return (
    <div className="checkout-page">
      <div className="checkout-container">
        
        {/* ✅ ORDER SUMMARY */}
        <div className="order-summary">
          <h2>Order Summary</h2>
          
          <div className="summary-items">
            {cart.map(item => (
              <div key={item._id} className="summary-item">
                <span>{item.itemName} x {item.quantity}</span>
                <span>₹{item.itemPrice * item.quantity}</span>
              </div>
            ))}
          </div>

          <div className="summary-total">
            <span>Total Amount</span>
            <span className="total-price">₹{totalAmount}</span>
          </div>
        </div>

        {/* ✅ PAYMENT METHOD SELECTION */}
        <div className="payment-section">
          <h3>Select Payment Method</h3>
          
          <div className="payment-options">
            <button
              className={`payment-option ${paymentMethod === "Cash" ? "active" : ""}`}
              onClick={() => setPaymentMethod("Cash")}
            >
              <div className="payment-icon">💵</div>
              <div>
                <h4>Cash</h4>
                <p>Pay with cash</p>
              </div>
            </button>

            <button
              className={`payment-option ${paymentMethod === "UPI" ? "active" : ""}`}
              onClick={() => setPaymentMethod("UPI")}
            >
              <div className="payment-icon">📱</div>
              <div>
                <h4>UPI</h4>
                <p>Scan QR code</p>
              </div>
            </button>
          </div>
        </div>

        {/* ✅ CASH CONFIRMATION */}
        {paymentMethod === "Cash" && (
          <div className="payment-confirmation cash-confirmation">
            <div className="confirmation-icon">✅</div>
            <h3>Cash Payment</h3>
            <p>Please collect ₹{totalAmount} from customer</p>
          </div>
        )}

        {/* ✅ UPI QR CODE */}
        {paymentMethod === "UPI" && (
          <div className="payment-confirmation upi-confirmation">
            <h3>Scan QR Code</h3>
            <p className="upi-instruction">Ask customer to scan and pay ₹{totalAmount}</p>
            
            <div className="qr-container">
              <img 
                src="https://upload.wikimedia.org/wikipedia/commons/d/d0/QR_code_for_mobile_English_Wikipedia.svg" 
                alt="UPI QR Code" 
                className="qr-code"
              />
            </div>
            
            <p className="qr-note">Sample QR Code - Replace with your UPI QR</p>
          </div>
        )}

        {/* ✅ CONFIRM PAYMENT BUTTON */}
        {paymentMethod && (
          <button 
            className="confirm-payment-btn"
            onClick={handlePayment}
            disabled={isProcessing}
          >
            {isProcessing ? "Processing..." : paymentMethod === "Cash" ? "Confirm Payment Received" : "Payment Completed"}
          </button>
        )}

      </div>
    </div>
  );
}

export default Checkout;