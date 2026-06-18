import { useEffect, useState, useContext } from "react";
import { useParams, useNavigate } from "react-router-dom";
import axios from "axios";
import { CartContext } from "../context/CartContext";

function ProductDetails() {
    const { id } = useParams();
    const navigate = useNavigate();
    const { addToCart } = useContext(CartContext);

    const [product, setProduct] = useState(null);
    const [quantity, setQuantity] = useState(1);
    const [selectedSize, setSelectedSize] = useState("");

    useEffect(() => {
        axios
            .get(`https://shopez-1-kjae.onrender.com/api/products/${id}`)
            .then((res) => {
                const productData = {
                    ...res.data,
                    mainImg: res.data.mainImg || res.data.image || "",
                };
                setProduct(productData);
            })
            .catch((err) => console.log(err));
    }, [id]);

    if (!product) return <h2 style={{ color: "white" }}>Loading...</h2>;

    const discountedPrice =
        product.price - (product.price * (product.discount || 0)) / 100;

    const handleAddToCart = () => {
        if (product.category?.toLowerCase() === "fashion" && !selectedSize) {
            alert("Please select a size");
            return;
        }

        addToCart(
            {
                ...product,
                mainImg: product.mainImg,
                size:
                    product.category?.toLowerCase() === "fashion"
                        ? selectedSize
                        : null,
            },
            quantity
        );

        navigate("/cart");
    };

    const handleOrderNow = () => {
        if (product.category?.toLowerCase() === "fashion" && !selectedSize) {
            alert("Please select a size");
            return;
        }

        addToCart(
            {
                ...product,
                mainImg: product.mainImg,
                size:
                    product.category?.toLowerCase() === "fashion"
                        ? selectedSize
                        : null,
            },
            quantity
        );

        navigate("/checkout");
    };

    return (
        <div
            style={{
                padding: "60px",
                display: "flex",
                gap: "60px",
                minHeight: "100vh",
                background: "linear-gradient(135deg, #0f0c29, #302b63, #24243e)",
                color: "white",
                alignItems: "center",
            }}
        >
            <div>
                <img
                    src={product.mainImg}
                    alt={product.name}
                    style={{
                        width: "420px",
                        borderRadius: "15px",
                    }}
                />
            </div>

            <div style={{ maxWidth: "600px" }}>
                <h2 style={{ fontSize: "36px", marginBottom: "15px" }}>
                    {product.name}
                </h2>

                <p style={{ color: "#e5e5e5", marginBottom: "20px" }}>
                    {product.description}
                </p>

                <h3 style={{ marginBottom: "20px" }}>
                    <span style={{ color: "#00ff9d", fontSize: "24px" }}>
                        ₹{discountedPrice.toFixed(2)}
                    </span>
                    <span
                        style={{
                            textDecoration: "line-through",
                            marginLeft: "15px",
                            color: "#cccccc",
                        }}
                    >
                        ₹{product.price}
                    </span>
                    <span
                        style={{
                            marginLeft: "15px",
                            color: "#00ff00",
                        }}
                    >
                        {product.discount}% OFF
                    </span>
                </h3>

                {/* SIZE ONLY FOR FASHION */}
                {product.category?.toLowerCase() === "fashion" && (
                    <>
                        <label style={{ fontWeight: "bold" }}>
                            Select Size:
                        </label>

                        <div
                            style={{
                                marginTop: "10px",
                                display: "flex",
                                gap: "10px",
                                marginBottom: "20px",
                            }}
                        >
                            {["S", "M", "L", "XL"].map((size) => (
                                <button
                                    key={size}
                                    onClick={() => setSelectedSize(size)}
                                    style={{
                                        padding: "8px 15px",
                                        borderRadius: "6px",
                                        border:
                                            selectedSize === size
                                                ? "2px solid #00ff9d"
                                                : "1px solid #00c6ff",
                                        backgroundColor:
                                            selectedSize === size
                                                ? "#00ff9d"
                                                : "transparent",
                                        color:
                                            selectedSize === size
                                                ? "black"
                                                : "white",
                                        fontWeight:
                                            selectedSize === size
                                                ? "600"
                                                : "normal",
                                        cursor: "pointer",
                                        transition: "0.2s",
                                    }}
                                >
                                    {size}
                                </button>
                            ))}
                        </div>
                    </>
                )}

                <div style={{ marginBottom: "25px" }}>
                    <label style={{ marginRight: "10px" }}>
                        Quantity:
                    </label>
                    <select
                        value={quantity}
                        onChange={(e) =>
                            setQuantity(Number(e.target.value))
                        }
                        style={{
                            padding: "6px 10px",
                            borderRadius: "6px",
                            border: "none",
                            background: "rgba(255,255,255,0.2)",
                            color: "white",
                        }}
                    >
                        {[1, 2, 3, 4, 5].map((num) => (
                            <option
                                key={num}
                                value={num}
                                style={{
                                    background: "#2c2c54",
                                    color: "white",
                                }}
                            >
                                {num}
                            </option>
                        ))}
                    </select>
                </div>

                <button
                    onClick={handleAddToCart}
                    style={{
                        padding: "14px 30px",
                        background: "#ff3f6c",
                        color: "white",
                        border: "none",
                        borderRadius: "8px",
                        marginRight: "20px",
                        cursor: "pointer",
                        fontWeight: "600",
                    }}
                >
                    Add to Cart
                </button>

                <button
                    onClick={handleOrderNow}
                    style={{
                        padding: "14px 30px",
                        background: "green",
                        color: "white",
                        border: "none",
                        borderRadius: "8px",
                        cursor: "pointer",
                        fontWeight: "600",
                    }}
                >
                    Order Now
                </button>
            </div>
        </div>
    );
}

export default ProductDetails;
