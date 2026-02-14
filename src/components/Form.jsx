// import axios from 'axios';
// import React, { useEffect, useState } from 'react'

// export const Form = ({editdata, handlefetch}) => {
//     const [itemImage, setItemImage] = useState('');
//     const [itemName, setItemName] = useState('');
//     const [itemPrice, setItemPrice] = useState('');

//     useEffect(()=>{
//         if(editdata){
//             setItemImage(editdata.itemImage);
//             setItemName(editdata.itemName)
//             setItemPrice(editdata.itemPrice)
//         }
//         else{
//             setItemImage('');
//             setItemName('')
//             setItemPrice('')
//         }
//     },[editdata])

//     async function handlesubmit(e) {
//         e.preventDefault();
//         if (editdata) {
//             await axios.put(`http://localhost:10000/updating/${editdata._id}`,{itemImage, itemName, itemPrice: Number(itemPrice)}).then((res)=>{
//                 alert(res.data);
//                 handlefetch();
//             })
//         }
//         else{
//             await axios.post("http://localhost:10000/pushing/",{itemImage, itemName, itemPrice}).then((res)=>{
//                 console.log(res.data);
//                 handlefetch();
//                 if (res.data) {
//                     alert(res.data);
//                 }
//                 else{
//                     alert("Check data");
//                 }
//             }) 
//         }
//     }
//   return (
//     <div>
//         <form onSubmit={handlesubmit}>
//             <input type="text" value={itemImage} placeholder="Enter image URL" onChange={(e) => setItemImage(e.target.value)}/>
//             <input type="text" value={itemName} placeholder='Enter name of the item' onChange={(e)=>setItemName(e.target.value)}/>
//             <input type="number" value={itemPrice} placeholder='Enter price of the item' onChange={(e)=>setItemPrice(e.target.value)}/>
//             <button type='submit'>Add</button>
//         </form>
//     </div>
//   )
// }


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

        // Validation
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
                // Update existing product
                await axios.put(`http://localhost:10000/updating/${editdata._id}`, {
                    itemImage, 
                    itemName, 
                    itemPrice: Number(itemPrice)
                }).then((res) => {
                    alert(res.data);
                    handlefetch();
                    // Clear form after edit
                    setItemImage('');
                    setItemName('');
                    setItemPrice('');
                })
            }
            else {
                // Add new product
                await axios.post("http://localhost:10000/pushing/", {
                    itemImage, 
                    itemName, 
                    itemPrice: Number(itemPrice)
                }).then((res) => {
                    console.log(res.data);
                    handlefetch();
                    if (res.data) {
                        alert(res.data);
                        // Clear form after successful add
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