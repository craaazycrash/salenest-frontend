// import { useEffect, useState } from "react";
// import axios from "axios";

// function DailySales() {
//   const [sales, setSales] = useState([]);

//   useEffect(() => {
//     fetchSales();
//   }, []);

//   const fetchSales = async () => {
//     const res = await axios.get("http://localhost:10000/sales");
//     setSales(res.data);
//   };

//   const totalRevenue = sales.reduce(
//     (total, sale) => total + sale.totalAmount,
//     0
//   );

//   return (
//     <div>
//       <h2>Daily Sales</h2>

//       {sales.map(sale => (
//         <div key={sale._id}>
//           <p>{new Date(sale.date).toLocaleString()}</p>
//           <p>₹{sale.totalAmount}</p>
//         </div>
//       ))}

//       <h3>Total Revenue: ₹{totalRevenue}</h3>
//     </div>
//   );
// }

// export default DailySales;


import { useEffect, useState } from "react";
import axios from "axios";
import "./DailySales.css";

function DailySales() {
  const [sales, setSales] = useState([]);
  const [filteredSales, setFilteredSales] = useState([]);
  const [selectedDate, setSelectedDate] = useState("");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchSales();
  }, []);

  const fetchSales = async () => {
    try {
      setLoading(true);
      const res = await axios.get("http://localhost:10000/sales");
      setSales(res.data);
      setFilteredSales(res.data);
    } catch (error) {
      console.error("Error fetching sales:", error);
      alert("Failed to load sales data");
    } finally {
      setLoading(false);
    }
  };

  // ✅ Filter by date
  const handleDateFilter = (date) => {
    setSelectedDate(date);
    
    if (!date) {
      setFilteredSales(sales);
      return;
    }

    const filtered = sales.filter(sale => {
      const saleDate = new Date(sale.date).toISOString().split('T')[0];
      return saleDate === date;
    });

    setFilteredSales(filtered);
  };

  // ✅ Get today's date in YYYY-MM-DD format
  const getTodayDate = () => {
    return new Date().toISOString().split('T')[0];
  };

  // ✅ Calculate total revenue
  const totalRevenue = filteredSales.reduce(
    (total, sale) => total + sale.totalAmount,
    0
  );

  // ✅ Calculate today's revenue
  const todayRevenue = sales
    .filter(sale => {
      const saleDate = new Date(sale.date).toISOString().split('T')[0];
      return saleDate === getTodayDate();
    })
    .reduce((total, sale) => total + sale.totalAmount, 0);

  if (loading) {
    return (
      <div className="loading-container">
        <div className="loader"></div>
        <p>Loading sales data...</p>
      </div>
    );
  }

  return (
    <div className="daily-sales-page">
      
      {/* ✅ HEADER WITH STATS */}
      <div className="sales-header">
        <h2>Daily Sales</h2>
        
        <div className="stats-cards">
          <div className="stat-card today">
            <div className="stat-icon">📅</div>
            <div className="stat-info">
              <span className="stat-label">Today's Revenue</span>
              <span className="stat-value">₹{todayRevenue}</span>
            </div>
          </div>

          <div className="stat-card total">
            <div className="stat-icon">💰</div>
            <div className="stat-info">
              <span className="stat-label">
                {selectedDate ? "Filtered Revenue" : "Total Revenue"}
              </span>
              <span className="stat-value">₹{totalRevenue}</span>
            </div>
          </div>
        </div>
      </div>

      {/* ✅ DATE FILTER */}
      <div className="filter-section">
        <label htmlFor="date-filter">Filter by Date:</label>
        <div className="filter-controls">
          <input
            id="date-filter"
            type="date"
            value={selectedDate}
            onChange={(e) => handleDateFilter(e.target.value)}
            max={getTodayDate()}
          />
          {selectedDate && (
            <button 
              className="clear-filter-btn"
              onClick={() => handleDateFilter("")}
            >
              Clear Filter
            </button>
          )}
        </div>
      </div>

      {/* ✅ SALES LIST */}
      {filteredSales.length === 0 ? (
        <div className="no-sales">
          <div className="no-sales-icon">📊</div>
          <h3>No sales found</h3>
          <p>
            {selectedDate 
              ? "No sales on this date" 
              : "Start making sales to see them here"
            }
          </p>
        </div>
      ) : (
        <div className="sales-list">
          {filteredSales.map((sale) => (
            <div key={sale._id} className="sale-card">
              
              <div className="sale-header-row">
                <span className="sale-date">
                  {new Date(sale.date).toLocaleDateString('en-IN', {
                    day: 'numeric',
                    month: 'short',
                    year: 'numeric'
                  })}
                </span>
                <span className="sale-time">
                  {new Date(sale.date).toLocaleTimeString('en-IN', {
                    hour: '2-digit',
                    minute: '2-digit'
                  })}
                </span>
              </div>

              <div className="sale-details">
                <div className="detail-item">
                  <span className="detail-label">Items</span>
                  <span className="detail-value">
                    {sale.items.reduce((total, item) => total + item.quantity, 0)}
                  </span>
                </div>

                <div className="detail-item">
                  <span className="detail-label">Payment</span>
                  <span className={`payment-badge ${sale.paymentMethod.toLowerCase()}`}>
                    {sale.paymentMethod === "Cash" ? "💵" : "📱"} {sale.paymentMethod}
                  </span>
                </div>

                <div className="detail-item amount">
                  <span className="detail-label">Amount</span>
                  <span className="sale-amount">₹{sale.totalAmount}</span>
                </div>
              </div>

              {/* ✅ ITEMS BREAKDOWN */}
              <details className="items-breakdown">
                <summary>View Items</summary>
                <div className="items-list">
                  {sale.items.map((item, idx) => (
                    <div key={idx} className="breakdown-item">
                      <span>{item.itemName} x {item.quantity}</span>
                      <span>₹{item.itemPrice * item.quantity}</span>
                    </div>
                  ))}
                </div>
              </details>

            </div>
          ))}
        </div>
      )}

      {/* ✅ SUMMARY FOOTER */}
      {filteredSales.length > 0 && (
        <div className="sales-summary">
          <div className="summary-item">
            <span>Total Transactions</span>
            <span className="summary-value">{filteredSales.length}</span>
          </div>
          <div className="summary-item">
            <span>Total Revenue</span>
            <span className="summary-value revenue">₹{totalRevenue}</span>
          </div>
        </div>
      )}

    </div>
  );
}

export default DailySales;