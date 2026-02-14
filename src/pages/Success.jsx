import { useLocation, useNavigate } from "react-router-dom";
import { useEffect } from "react";
import "./Success.css";

function Success() {
  const location = useLocation();
  const navigate = useNavigate();
  const saleData = location.state;

  useEffect(() => {
    if (!saleData) {
      navigate("/");
    }
  }, [saleData, navigate]);

  if (!saleData) return null;

  const downloadBill = () => {
    // ✅ Create bill content
    const billContent = `
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
        SALENEST - INVOICE
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Date: ${new Date(saleData.date).toLocaleString()}
Transaction ID: ${saleData.saleId}

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
ITEMS:
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

${saleData.items.map(item => `
${item.itemName}
Qty: ${item.quantity} x ₹${item.itemPrice} = ₹${item.quantity * item.itemPrice}
`).join('\n')}

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

TOTAL AMOUNT: ₹${saleData.totalAmount}
PAYMENT METHOD: ${saleData.paymentMethod}

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
      Thank you for your purchase!
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
    `;

    // ✅ Create downloadable text file
    const blob = new Blob([billContent], { type: 'text/plain' });
    const url = window.URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `SaleNest_Bill_${saleData.saleId}.txt`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    window.URL.revokeObjectURL(url);
  };

  return (
    <div className="success-page">
      <div className="success-container">
        
        {/* ✅ SUCCESS ANIMATION */}
        <div className="success-icon">
          <div className="checkmark">✓</div>
        </div>

        <h1>Payment Successful!</h1>
        <p className="success-message">
          Your transaction has been completed successfully
        </p>

        {/* ✅ TRANSACTION DETAILS */}
        <div className="transaction-details">
          <h3>Transaction Details</h3>
          
          <div className="detail-row">
            <span>Transaction ID</span>
            <span className="detail-value">{saleData.saleId}</span>
          </div>

          <div className="detail-row">
            <span>Date & Time</span>
            <span className="detail-value">
              {new Date(saleData.date).toLocaleString()}
            </span>
          </div>

          <div className="detail-row">
            <span>Payment Method</span>
            <span className="detail-value">{saleData.paymentMethod}</span>
          </div>

          <div className="detail-row">
            <span>Items</span>
            <span className="detail-value">{saleData.items.length}</span>
          </div>

          <div className="detail-row total-row">
            <span>Total Amount</span>
            <span className="total-value">₹{saleData.totalAmount}</span>
          </div>
        </div>

        {/* ✅ ITEMS LIST */}
        <div className="items-list">
          <h4>Items Purchased</h4>
          {saleData.items.map((item, index) => (
            <div key={index} className="purchased-item">
              <span>{item.itemName} x {item.quantity}</span>
              <span>₹{item.itemPrice * item.quantity}</span>
            </div>
          ))}
        </div>

        {/* ✅ ACTION BUTTONS */}
        <div className="success-actions">
          <button className="download-btn" onClick={downloadBill}>
            📄 Download Bill
          </button>

          <button 
            className="continue-btn" 
            onClick={() => navigate("/")}
          >
            Continue Shopping
          </button>

          <button 
            className="view-sales-btn" 
            onClick={() => navigate("/sales")}
          >
            View All Sales
          </button>
        </div>

      </div>
    </div>
  );
}

export default Success;