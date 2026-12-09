
import { useState } from "react";
import { Link } from "react-router-dom";
import { useCart } from "../context/useCart";
import "./Checkout.css";

function Checkout() {
  const { cart, cartTotal, clearCart } = useCart();

  const [orderPlaced, setOrderPlaced] = useState(false);
  const [orderedTotal, setOrderedTotal] = useState(0);
  const [paymentMethod, setPaymentMethod] = useState("cod");

  const handleSubmit = (event) => {
    event.preventDefault();

    if (cart.length === 0) return;

    setOrderedTotal(cartTotal);
    clearCart();
    setOrderPlaced(true);
  };

  if (orderPlaced) {
    return (
      <div className="checkout-page">
        <div className="order-success">
          <div className="success-icon">✓</div>
          <h1>Order Placed Successfully!</h1>
          <p>Thank you for shopping with ShopEase.</p>
          <h3>Order Total: ${orderedTotal.toFixed(2)}</h3>
          <p>Payment Method: {paymentMethod.toUpperCase()}</p>
          <p>Your demo order has been received successfully.</p>
          <Link to="/products" className="checkout-btn">
            Continue Shopping
          </Link>
        </div>
      </div>
    );
  }

  if (cart.length === 0) {
    return (
      <div className="checkout-page">
        <div className="order-success">
          <h2>Your cart is empty!</h2>
          <p>Add products before proceeding to checkout.</p>
          <Link to="/products" className="checkout-btn">
            Explore Products
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="checkout-page">
      <div className="checkout-heading">
        <span>SECURE CHECKOUT</span>
        <h1>Complete Your Order</h1>
        <p>Enter your delivery and payment details below.</p>
      </div>

      <div className="checkout-layout">
        <form className="checkout-form" onSubmit={handleSubmit}>
          <h2>Delivery Information</h2>

          <label>Full Name</label>
          <input type="text" placeholder="Enter your full name" required />

          <label>Email Address</label>
          <input type="email" placeholder="Enter your email" required />

          <label>Phone Number</label>
          <input
            type="tel"
            placeholder="Enter your phone number"
            pattern="[0-9]{10}"
            title="Enter a valid 10-digit phone number"
            required
          />

          <label>Delivery Address</label>
          <textarea
            placeholder="House number, street and area"
            rows="3"
            required
          />

          <div className="checkout-two-columns">
            <div>
              <label>City</label>
              <input type="text" placeholder="City" required />
            </div>

            <div>
              <label>PIN Code</label>
              <input
                type="text"
                placeholder="6-digit PIN"
                pattern="[0-9]{6}"
                title="Enter a valid 6-digit PIN code"
                required
              />
            </div>
          </div>

          <h2>Choose Payment Method</h2>

          <div className="payment-methods">
            <label className={`payment-option ${paymentMethod === "cod" ? "selected" : ""}`}>
              <input
                type="radio"
                name="payment"
                value="cod"
                checked={paymentMethod === "cod"}
                onChange={(e) => setPaymentMethod(e.target.value)}
              />
              <span>💵 Cash on Delivery</span>
            </label>

            <label className={`payment-option ${paymentMethod === "upi" ? "selected" : ""}`}>
              <input
                type="radio"
                name="payment"
                value="upi"
                checked={paymentMethod === "upi"}
                onChange={(e) => setPaymentMethod(e.target.value)}
              />
              <span>📱 UPI (Google Pay / PhonePe / Paytm)</span>
            </label>

            <label className={`payment-option ${paymentMethod === "card" ? "selected" : ""}`}>
              <input
                type="radio"
                name="payment"
                value="card"
                checked={paymentMethod === "card"}
                onChange={(e) => setPaymentMethod(e.target.value)}
              />
              <span>💳 Credit / Debit Card</span>
            </label>

            <label className={`payment-option ${paymentMethod === "netbanking" ? "selected" : ""}`}>
              <input
                type="radio"
                name="payment"
                value="netbanking"
                checked={paymentMethod === "netbanking"}
                onChange={(e) => setPaymentMethod(e.target.value)}
              />
              <span>🏦 Net Banking</span>
            </label>
          </div>

          {paymentMethod === "upi" && (
            <div className="payment-details">
              <label>UPI ID</label>
              <input
                type="text"
                placeholder="example@upi"
                required
                pattern="[a-zA-Z0-9._-]+@[a-zA-Z0-9.-]+"
                title="Enter a valid UPI ID"
              />
              <p>Demo only. No real UPI transaction will occur.</p>
            </div>
          )}

          {paymentMethod === "card" && (
            <div className="payment-details">
              <label>Cardholder Name</label>
              <input type="text" placeholder="Name on card" required />

              <label>Card Number</label>
              <input
                type="text"
                placeholder="1234 5678 9012 3456"
                inputMode="numeric"
                pattern="[0-9 ]{13,19}"
                title="Enter a valid card number"
                required
              />

              <div className="checkout-two-columns">
                <div>
                  <label>Expiry Date</label>
                  <input type="text" placeholder="MM/YY" pattern="(0[1-9]|1[0-2])/[0-9]{2}" required />
                </div>
                <div>
                  <label>CVV</label>
                  <input type="password" placeholder="CVV" inputMode="numeric" pattern="[0-9]{3,4}" required />
                </div>
              </div>
              <p>Demo only. Never enter real card details.</p>
            </div>
          )}

          {paymentMethod === "netbanking" && (
            <div className="payment-details">
              <label>Select Your Bank</label>
              <select required defaultValue="">
                <option value="" disabled>Select Bank</option>
                <option value="sbi">State Bank of India</option>
                <option value="hdfc">HDFC Bank</option>
                <option value="icici">ICICI Bank</option>
                <option value="axis">Axis Bank</option>
                <option value="other">Other Bank</option>
              </select>
              <p>Demo only. No real banking transaction will occur.</p>
            </div>
          )}

          <p className="payment-note">
            This is a demo checkout. No real payment will be collected.
          </p>

          <button type="submit" className="checkout-btn">
            Place Order →
          </button>
        </form>

        <div className="checkout-summary">
          <h2>Order Summary</h2>

          {cart.map((item) => (
            <div className="checkout-product" key={item.id}>
              <img src={item.image} alt={item.title} />
              <div>
                <h4>{item.title}</h4>
                <p>Quantity: {item.quantity}</p>
                <strong>
                  ${(item.price * item.quantity).toFixed(2)}
                </strong>
              </div>
            </div>
          ))}

          <div className="checkout-total">
            <span>Grand Total</span>
            <strong>${cartTotal.toFixed(2)}</strong>
          </div>

          <Link to="/cart" className="back-to-cart">
            ← Back to Cart
          </Link>
        </div>
      </div>
    </div>
  );
}

export default Checkout;
