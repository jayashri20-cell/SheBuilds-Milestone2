
import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import { useCart } from "../context/useCart";
import "./ProductDetails.css";

function ProductDetails() {
  const { id } = useParams();
  const { addToCart } = useCart();

  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    setLoading(true);
    setError("");

    fetch(`https://fakestoreapi.com/products/${id}`)
      .then((response) => {
        if (!response.ok) {
          throw new Error("Product not found");
        }
        return response.json();
      })
      .then((data) => {
        setProduct(data);
        setLoading(false);
      })
      .catch((err) => {
        console.error(err);
        setError("Unable to load product details.");
        setLoading(false);
      });
  }, [id]);

  const handleAddToCart = () => {
    addToCart(product);
    alert("Product added to cart successfully!");
  };

  if (loading) {
    return <h2>Loading product details...</h2>;
  }

  if (error || !product) {
    return (
      <div className="details-page">
        <h2>{error || "Product not found."}</h2>
        <Link to="/products">Back to Products</Link>
      </div>
    );
  }

  return (
    <div className="details-page">
      <div className="details-container">
        <div className="details-image">
          <img src={product.image} alt={product.title} />
        </div>

        <div className="details-content">
          <span className="details-category">
            {product.category}
          </span>

          <h1>{product.title}</h1>

          <p className="details-rating">
            ⭐ {product.rating.rate} / 5 ({product.rating.count} reviews)
          </p>

          <h2 className="details-price">
            ${product.price.toFixed(2)}
          </h2>

          <p className="details-description">
            {product.description}
          </p>

          <button
            className="details-cart-btn"
            onClick={handleAddToCart}
          >
            Add to Cart
          </button>

          <br />

          <Link to="/products" className="back-link">
            ← Back to Products
          </Link>
        </div>
      </div>
    </div>
  );
}

export default ProductDetails;
