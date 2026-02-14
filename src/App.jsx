import { BrowserRouter, Routes, Route, Link, useLocation } from "react-router-dom";
import { useContext } from "react";
import { CartContext } from "./context/Cartcontext";
import { View } from "./components/View";
import Cart from "./pages/Cart";
import DailySales from "./pages/DailySales";
import Checkout from "./pages/Checkout";
import Success from "./pages/Success";
import "./App.css";
import './theme.css';
import { Alert } from "antd";

function NavBar() {
  const { totalItems } = useContext(CartContext);
  const location = useLocation();

  const isActive = (path) => location.pathname === path;

  return (
    <nav className="navbar">
      <div className="nav-container">
        <Link to="/" className="nav-brand">
          🛍️ SaleNest
        </Link>

        <div className="nav-links">
          <Link 
            to="/" 
            className={`nav-link ${isActive("/") ? "active" : ""}`}
          >
            <span className="nav-icon">🏪</span>
            <span className="nav-text">Shop</span>
          </Link>

          <Link 
            to="/cart" 
            className={`nav-link ${isActive("/cart") ? "active" : ""}`}
          >
            <span className="nav-icon cart-icon">
              🛒
              {totalItems > 0 && (
                <span className="cart-badge">{totalItems}</span>
              )}
            </span>
            <span className="nav-text">Cart</span>
          </Link>

          <Link 
            to="/sales" 
            className={`nav-link ${isActive("/sales") ? "active" : ""}`}
          >
            <span className="nav-icon">📊</span>
            <span className="nav-text">Sales</span>
          </Link>
        </div>
      </div>
    </nav>
  );
}

function App() {
  return (
    <BrowserRouter>
      <NavBar />
      
      <div className="app-content">
        <Routes>
          <Route path="/" element={<View />} />
          <Route path="/cart" element={<Cart />} />
          <Route path="/checkout" element={<Checkout />} />
          <Route path="/success" element={<Success />} />
          <Route path="/sales" element={<DailySales />} />
          <Route path="/alert" element={<Alert></Alert>}></Route>
        </Routes>
      </div>
    </BrowserRouter>
  );
}

export default App;