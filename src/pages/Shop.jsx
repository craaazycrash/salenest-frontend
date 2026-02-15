import { useEffect, useState, useContext } from "react";
import axios from "axios";
import { CartContext } from "../context/Cartcontext";
import { View } from "../components/View";

function Shop() {
  const [products, setProducts] = useState([]);
  const { addToCart } = useContext(CartContext);

  useEffect(() => {
    fetchProducts();
  }, []);

  const fetchProducts = async () => {
    const res = await axios.get("https://salenest-backend-1.onrender.com/getting");
    setProducts(res.data);
  };

  return (
    <div>
      <h2>Shop</h2>
      <View></View>
      {products.map(product => (
        <div key={product._id}>
          <img src={product.itemImage} width="100" />
          <h4>{product.itemName}</h4>
          <p>₹{product.itemPrice}</p>
          <button onClick={() => addToCart(product)}>
            Add to Cart
          </button>
        </div>
      ))}
    </div>
  );
}

export default Shop;
