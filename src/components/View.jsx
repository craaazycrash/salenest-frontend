// import React, { useEffect, useState } from 'react'
// import { Form } from '../components/Form'
// import axios from 'axios'
// import { useContext } from "react";
// import { CartContext } from "../context/Cartcontext";


// export const View = () => {
//     const [viewdata, setViewdata] = useState([])
//     const [editdata, setEditdata] = useState(null)
//     const { addToCart } = useContext(CartContext);

//     console.log(editdata);
    
//     useEffect(()=>{
//         handlefetch();
//     },[])

//     async function handlefetch() {
//         const res = await axios.get("http://localhost:10000/getting/");
//         setViewdata(res.data);
//     }

//     async function handledelete(datas) {
//         await axios.delete(`http://localhost:10000/deleting/${datas._id}`).then((res)=>{
//             alert(res.data);
//             handlefetch();
//         })
//     }


//   return (
//     <div>
//         <Form editdata = {editdata} handlefetch = {()=> handlefetch()}></Form>
//         {
//             viewdata.map((dd)=>
//             <div key={dd._id}>
//                 <img src={dd.itemImage} alt="" />
//                 <h5>{dd.itemName}</h5>
//                 <h5>{dd.itemPrice}</h5>
//                 <button onClick={()=>setEditdata(dd)}>EDIT</button>
//                 <button onClick={()=>handledelete(dd)}>DELETE</button>
//                 <button onClick={() => addToCart(dd)}>Add to Cart</button>

//             </div>
//             )
//         }
//     </div>
//   )
// }


import React, { useEffect, useState } from 'react'
import { Form } from '../components/Form'
import axios from 'axios'
import { useContext } from "react";
import { CartContext } from "../context/Cartcontext";

export const View = () => {
    const [viewdata, setViewdata] = useState([])
    const [editdata, setEditdata] = useState(null)
    const [loading, setLoading] = useState(true)
    const { addToCart } = useContext(CartContext);

    useEffect(() => {
        handlefetch();
    }, [])

    async function handlefetch() {
        try {
            setLoading(true);
            const res = await axios.get("http://localhost:10000/getting/");
            setViewdata(res.data);
        } catch (error) {
            console.error("Error fetching products:", error);
            alert("Failed to load products");
        } finally {
            setLoading(false);
        }
    }

    async function handledelete(datas) {
        if (!window.confirm(`Are you sure you want to delete ${datas.itemName}?`)) {
            return;
        }

        try {
            await axios.delete(`http://localhost:10000/deleting/${datas._id}`);
            alert("Product deleted successfully!");
            handlefetch();
        } catch (error) {
            console.error("Error deleting product:", error);
            alert("Failed to delete product");
        }
    }

    const handleAddToCart = (item) => {
        addToCart(item);
        // Optional: Show success message
        alert(`${item.itemName} added to cart!`);
    }

    return (
        <div className="shop-page">
            {/* ✅ PAGE HEADER */}
            <div className="shop-header">
                <h2>🏪 Shop</h2>
                <p>Add and manage your products</p>
            </div>

            {/* ✅ PRODUCT FORM */}
            <div className="product-form-section">
                <h3>{editdata ? "📝 Edit Product" : "➕ Add New Product"}</h3>
                <Form editdata={editdata} handlefetch={handlefetch} />
                {editdata && (
                    <button 
                        className="cancel-edit-btn"
                        onClick={() => setEditdata(null)}
                        style={{
                            marginTop: '10px',
                            padding: '12px',
                            background: '#f44336',
                            color: 'white',
                            border: 'none',
                            borderRadius: '10px',
                            cursor: 'pointer',
                            fontWeight: '600'
                        }}
                    >
                        Cancel Edit
                    </button>
                )}
            </div>

            {/* ✅ PRODUCTS SECTION */}
            <div className="products-section">
                <div className="section-header">
                    <h3 className="section-title">Products</h3>
                    <span className="products-count">{viewdata.length} items</span>
                </div>

                {/* ✅ LOADING STATE */}
                {loading ? (
                    <div className="loading-spinner">
                        <div className="spinner"></div>
                        <p>Loading products...</p>
                    </div>
                ) : viewdata.length === 0 ? (
                    /* ✅ EMPTY STATE */
                    <div className="empty-products">
                        <div className="empty-icon">📦</div>
                        <h3>No products yet</h3>
                        <p>Add your first product using the form above</p>
                    </div>
                ) : (
                    /* ✅ PRODUCTS GRID */
                    <div className="products-grid">
                        {viewdata.map((product) => (
                            <div key={product._id} className="product-card">
                                <div className="product-image-container">
                                    <img 
                                        src={product.itemImage || "https://via.placeholder.com/300x200?text=No+Image"} 
                                        alt={product.itemName}
                                        className="product-image"
                                        onError={(e) => {
                                            e.target.src = "https://via.placeholder.com/300x200?text=Image+Not+Found";
                                        }}
                                    />
                                </div>

                                <div className="product-details">
                                    <h4 className="product-name">{product.itemName}</h4>
                                    <p className="product-price">₹{product.itemPrice}</p>

                                    <div className="product-actions">
                                        <button 
                                            className="btn btn-edit"
                                            onClick={() => setEditdata(product)}
                                            title="Edit product"
                                        >
                                            ✏️ Edit
                                        </button>

                                        <button 
                                            className="btn btn-delete"
                                            onClick={() => handledelete(product)}
                                            title="Delete product"
                                        >
                                            🗑️ Delete
                                        </button>

                                        <button 
                                            className="btn btn-add-cart"
                                            onClick={() => handleAddToCart(product)}
                                            title="Add to cart"
                                        >
                                            🛒 Add to Cart
                                        </button>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                )}
            </div>
        </div>
    )
}