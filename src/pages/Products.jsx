
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { useCart } from "../context/useCart";
import "./Products.css";

function Products() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("all");
  const [sort, setSort] = useState("default");

  const { addToCart } = useCart();

  // Convert USD to INR (demo conversion rate)
  const convertToINR = (price) => price * 85;

  useEffect(() => {
    fetch("https://fakestoreapi.com/products")
      .then((response) => {
        if (!response.ok) {
          throw new Error("Unable to load products");
        }

        return response.json();
      })
      .then((data) => {
        const shuffledProducts = [...data].sort(
          () => Math.random() - 0.5
        );

        setProducts(shuffledProducts);
        setLoading(false);
      })
      .catch((err) => {
        console.error(err);
        setError("Unable to load products. Please try again.");
        setLoading(false);
      });
  }, []);

  const categories = [
    "all",
    ...new Set(products.map((product) => product.category))
  ];

  const filteredProducts = products
    .filter((product) =>
      product.title.toLowerCase().includes(search.toLowerCase())
    )
    .filter((product) =>
      category === "all"
        ? true
        : product.category === category
    )
    .sort((a, b) => {
      if (sort === "low") {
        return a.price - b.price;
      }

      if (sort === "high") {
        return b.price - a.price;
      }

      return 0;
    });

  const handleAddToCart = (product) => {
    addToCart(product);
    alert("Product added to cart successfully!");
  };

  if (loading) {
    return (
      <h2 className="loading-message">
        Loading products...
      </h2>
    );
  }

  if (error) {
    return (
      <h2 className="error-message">
        {error}
      </h2>
    );
  }

  return (
    <div className="products-page">

      <div className="products-heading">
        <span>OUR COLLECTION</span>
        <h1>Explore Our Products</h1>
        <p>
          Discover amazing products selected just for you.
        </p>
      </div>

      <div className="product-filters">

        <input
          type="text"
          placeholder="🔍 Search products..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />

        <select
          value={category}
          onChange={(e) => setCategory(e.target.value)}
        >
          {categories.map((item) => (
            <option key={item} value={item}>
              {item === "all"
                ? "All Categories"
                : item.charAt(0).toUpperCase() + item.slice(1)}
            </option>
          ))}
        </select>

        <select
          value={sort}
          onChange={(e) => setSort(e.target.value)}
        >
          <option value="default">Sort By: Default</option>
          <option value="low">Price: Low to High</option>
          <option value="high">Price: High to Low</option>
        </select>

      </div>

      <div className="results-count">
        Showing {filteredProducts.length} products
      </div>

      {filteredProducts.length === 0 ? (

        <div className="no-products">
          <h2>No products found!</h2>
          <p>Try another search or category.</p>

          <button
            onClick={() => {
              setSearch("");
              setCategory("all");
              setSort("default");
            }}
          >
            Clear Filters
          </button>
        </div>

      ) : (

        <div className="products-grid">

          {filteredProducts.map((product) => (

            <div className="product-card" key={product.id}>

              <Link
                to={`/product/${product.id}`}
                className="product-image-link"
              >
                <img
                  src={product.image}
                  alt={product.title}
                />
              </Link>

              <div className="product-info">

                <span className="product-category">
                  {product.category}
                </span>

                <Link
                  to={`/product/${product.id}`}
                  className="product-title-link"
                >
                  <h3>{product.title}</h3>
                </Link>

                <p className="product-rating">
                  ⭐ {product.rating.rate} ({product.rating.count})
                </p>

                <div className="product-card-bottom">

                  <span className="product-price">
                    ₹{convertToINR(product.price).toFixed(2)}
                  </span>

                  <button
                    onClick={() => handleAddToCart(product)}
                  >
                    + Add
                  </button>

                </div>

              </div>

            </div>

          ))}

        </div>

      )}

    </div>
  );
}

export default Products;
