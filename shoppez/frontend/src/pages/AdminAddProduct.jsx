import { useState } from "react";
import axios from "axios";
import "./AdminAddProduct.css";

function AdminAddProduct() {

    const [product, setProduct] = useState({
        name: "",
        description: "",
        image: "",
        sizes: [],
        gender: "",
        category: "",
        price: "",
        discount: ""
    });

    const user = JSON.parse(localStorage.getItem("user"));

    const handleChange = (e) => {
        setProduct({
            ...product,
            [e.target.name]: e.target.value
        });
    };

    const handleSizeChange = (size) => {
        if (product.sizes.includes(size)) {
            setProduct({
                ...product,
                sizes: product.sizes.filter((s) => s !== size)
            });
        } else {
            setProduct({
                ...product,
                sizes: [...product.sizes, size]
            });
        }
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        if (!user?.token) {
            alert("Unauthorized. Please login again.");
            return;
        }

        // ✅ VALIDATION FOR FASHION
        if (product.category.toLowerCase() === "fashion" && product.sizes.length === 0) {
            alert("Please select at least one size for Fashion product.");
            return;
        }

        try {

            const productData = {
                ...product,
                category: product.category.toLowerCase(),
                price: Number(product.price),
                discount: Number(product.discount || 0),
                sizes:
                    product.category.toLowerCase() === "fashion"
                        ? product.sizes
                        : [] // only send sizes for fashion
            };

            await axios.post(
                "https://shopez-1-kjae.onrender.com/api/admin/add-product",
                productData,
                {
                    headers: {
                        Authorization: `Bearer ${user.token}`
                    }
                }
            );

            alert("Product added successfully ✅");

            setProduct({
                name: "",
                description: "",
                image: "",
                sizes: [],
                gender: "",
                category: "",
                price: "",
                discount: ""
            });

        } catch (error) {
            console.error(error.response?.data || error.message);
            alert(
                error.response?.data?.message ||
                "Error adding product ❌"
            );
        }
    };

    return (
        <div className="add-product-container">
            <div className="add-product-card">
                <h2 className="form-title">Add Product</h2>

                <form onSubmit={handleSubmit}>

                    <input
                        type="text"
                        name="name"
                        placeholder="Product Name"
                        value={product.name}
                        onChange={handleChange}
                        required
                    />

                    <input
                        type="text"
                        name="description"
                        placeholder="Product Description"
                        value={product.description}
                        onChange={handleChange}
                        required
                    />

                    <input
                        type="text"
                        name="image"
                        placeholder="Image URL"
                        value={product.image}
                        onChange={handleChange}
                        required
                    />

                    {/* ✅ Show sizes only for Fashion */}
                    {product.category.toLowerCase() === "fashion" && (
                        <div className="section">
                            <h4>Available Sizes</h4>
                            <div className="options-row">
                                {["S", "M", "L", "XL"].map(size => (
                                    <label key={size}>
                                        <input
                                            type="checkbox"
                                            checked={product.sizes.includes(size)}
                                            onChange={() => handleSizeChange(size)}
                                        />
                                        {size}
                                    </label>
                                ))}
                            </div>
                        </div>
                    )}

                    <div className="section">
                        <h4>Gender</h4>
                        <div className="options-row">
                            {["Men", "Women", "Unisex"].map(g => (
                                <label key={g}>
                                    <input
                                        type="radio"
                                        name="gender"
                                        value={g}
                                        checked={product.gender === g}
                                        onChange={handleChange}
                                    />
                                    {g}
                                </label>
                            ))}
                        </div>
                    </div>

                    <select
                        name="category"
                        value={product.category}
                        onChange={handleChange}
                        required
                    >
                        <option value="">Select Category</option>
                        <option value="mobiles">Mobiles</option>
                        <option value="groceries">Groceries</option>
                        <option value="electronics">Electronics</option>
                        <option value="fashion">Fashion</option>
                        <option value="sports">Sports</option>
                    </select>

                    <input
                        type="number"
                        name="price"
                        placeholder="Price"
                        value={product.price}
                        onChange={handleChange}
                        required
                    />

                    <input
                        type="number"
                        name="discount"
                        placeholder="Discount (%)"
                        value={product.discount}
                        onChange={handleChange}
                    />

                    <button type="submit">Add Product</button>

                </form>
            </div>
        </div>
    );
}

export default AdminAddProduct;
