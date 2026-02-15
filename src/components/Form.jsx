import axios from 'axios';
import React, { useEffect, useState } from 'react'

export const Form = ({editdata, handlefetch}) => {
    const [itemImage, setItemImage] = useState('');
    const [itemName, setItemName] = useState('');
    const [itemPrice, setItemPrice] = useState('');
    const [isSubmitting, setIsSubmitting] = useState(false);

    useEffect(() => {
        if(editdata) {
            setItemImage(editdata.itemImage);
            setItemName(editdata.itemName)
            setItemPrice(editdata.itemPrice)
        }
        else {
            setItemImage('');
            setItemName('')
            setItemPrice('')
        }
    }, [editdata])

    async function handlesubmit(e) {
        e.preventDefault();

        if (!itemName.trim()) {
            alert("Please enter product name");
            return;
        }

        if (!itemPrice || itemPrice <= 0) {
            alert("Please enter a valid price");
            return;
        }

        setIsSubmitting(true);

        try {
            if (editdata) {
                await axios.put(`https://salenest-backend-1.onrender.com/updating/${editdata._id}`, {
                    itemImage, 
                    itemName, 
                    itemPrice: Number(itemPrice)
                }).then((res) => {
                    alert(res.data);
                    handlefetch();
                    setItemImage('');
                    setItemName('');
                    setItemPrice('');
                })
            }
            else {
                await axios.post("https://salenest-backend-1.onrender.com/pushing/", {
                    itemImage, 
                    itemName, 
                    itemPrice: Number(itemPrice)
                }).then((res) => {
                    console.log(res.data);
                    handlefetch();
                    if (res.data) {
                        alert(res.data);
                        setItemImage('');
                        setItemName('');
                        setItemPrice('');
                    }
                    else {
                        alert("Check data");
                    }
                }) 
            }
        } catch (error) {
            console.error("Error submitting form:", error);
            alert("Failed to save product. Please try again.");
        } finally {
            setIsSubmitting(false);
        }
    }

    return (
        <form onSubmit={handlesubmit} className="product-form">
            <div className="form-group">
                <label htmlFor="itemImage">Product Image URL</label>
                <input 
                    id="itemImage"
                    className="form-input"
                    type="text" 
                    value={itemImage} 
                    placeholder="https://example.com/image.jpg" 
                    onChange={(e) => setItemImage(e.target.value)}
                />
            </div>

            <div className="form-group">
                <label htmlFor="itemName">Product Name *</label>
                <input 
                    id="itemName"
                    className="form-input"
                    type="text" 
                    value={itemName} 
                    placeholder='Enter product name' 
                    onChange={(e) => setItemName(e.target.value)}
                    required
                />
            </div>

            <div className="form-group">
                <label htmlFor="itemPrice">Price (₹) *</label>
                <input 
                    id="itemPrice"
                    className="form-input"
                    type="number" 
                    value={itemPrice} 
                    placeholder='Enter price' 
                    onChange={(e) => setItemPrice(e.target.value)}
                    required
                    min="0"
                    step="0.01"
                />
            </div>

            <div className="form-group">
                <button 
                    type='submit' 
                    className="form-submit-btn"
                    disabled={isSubmitting}
                >
                    {isSubmitting 
                        ? "Saving..." 
                        : editdata 
                            ? "💾 Update Product" 
                            : "➕ Add Product"
                    }
                </button>
            </div>
        </form>
    )
}