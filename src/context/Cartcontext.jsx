// import { createContext, useState } from "react";

// export const CartContext = createContext();

// export const CartProvider = ({ children }) => {
//   const [cart, setCart] = useState([]);

//   const addToCart = (item) => {
//     const existing = cart.find(i => i._id === item._id);

//     if (existing) {
//       setCart(cart.map(i =>
//         i._id === item._id
//           ? { ...i, quantity: i.quantity + 1 }
//           : i
//       ));
//     } else {
//       setCart([...cart, { ...item, quantity: 1 }]);
//     }
//   };

//   const removeFromCart = (id) => {
//     setCart(cart.filter(item => item._id !== id));
//   };

//   const clearCart = () => {
//     setCart([]);
//   };

//   const totalAmount = cart.reduce(
//     (total, item) => total + item.itemPrice * item.quantity,
//     0
//   );

//   return (
//     <CartContext.Provider
//       value={{ cart, addToCart, removeFromCart, clearCart, totalAmount }}
//     >
//       {children}
//     </CartContext.Provider>
//   );
// };


import { createContext, useState } from "react";

export const CartContext = createContext();

export const CartProvider = ({ children }) => {
  const [cart, setCart] = useState([]);

  const addToCart = (item) => {
    const existing = cart.find(i => i._id === item._id);

    if (existing) {
      setCart(cart.map(i =>
        i._id === item._id
          ? { ...i, quantity: i.quantity + 1 }
          : i
      ));
    } else {
      setCart([...cart, { ...item, quantity: 1 }]);
    }
  };

  // ✅ NEW: Increase quantity
  const increaseQuantity = (id) => {
    setCart(cart.map(item =>
      item._id === id
        ? { ...item, quantity: item.quantity + 1 }
        : item
    ));
  };

  // ✅ NEW: Decrease quantity (remove if becomes 0)
  const decreaseQuantity = (id) => {
    setCart(cart.map(item => {
      if (item._id === id) {
        const newQuantity = item.quantity - 1;
        return newQuantity > 0 ? { ...item, quantity: newQuantity } : null;
      }
      return item;
    }).filter(Boolean)); // Remove null items
  };

  const removeFromCart = (id) => {
    setCart(cart.filter(item => item._id !== id));
  };

  const clearCart = () => {
    setCart([]);
  };

  const totalAmount = cart.reduce(
    (total, item) => total + item.itemPrice * item.quantity,
    0
  );

  const totalItems = cart.reduce(
    (total, item) => total + item.quantity,
    0
  );

  return (
    <CartContext.Provider
      value={{ 
        cart, 
        addToCart, 
        removeFromCart, 
        clearCart, 
        totalAmount,
        totalItems,
        increaseQuantity,
        decreaseQuantity
      }}
    >
      {children}
    </CartContext.Provider>
  );
};