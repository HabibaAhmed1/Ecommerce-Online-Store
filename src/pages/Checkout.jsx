
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

import { getCart } from "../api/cart.api";
import { placeOrder } from "../api/orders.api";

import ShippingForm from "../components/checkout/ShippingForm";
import PaymentMethod from "../components/checkout/PaymentMethod";
import OrderSummary from "../components/checkout/OrderSummary";

function Checkout() {
  const navigate = useNavigate();

  const [cart, setCart] = useState(null);
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");

  const [paymentMethod, setPaymentMethod] = useState("cash");

  const [formData, setFormData] = useState({
    fullName: "",
    phone: "",
    country: "Egypt",
    city: "",
    address: "",
    postalCode: "",
    customerNote: "",
  });

  // Get cart data
  useEffect(() => {
    const fetchCart = async () => {
      try {
        setLoading(true);

        const response = await getCart();

        // API response: { success, itemCount, subtotal, items, ... }
        setCart(response.data);
      } catch (err) {
        console.error("GET CART ERROR:", err);
        setError(
          err.response?.data?.message ||
          "Unable to load your cart. Please try again."
        );
      } finally {
        setLoading(false);
      }
    };

    fetchCart();
  }, []);

  // Update shipping form
  const handleFormChange = (updatedData) => {
    setFormData(updatedData);
  };

  // Place order
  const handleSubmit = async (event) => {
    event.preventDefault();

    if (submitting) return;

    setError("");

    // Check cart
    if (!cart?.items?.length) {
      setError("Your cart is empty.");
      return;
    }

    // Check required shipping fields
    const requiredFields = [
      formData.fullName,
      formData.phone,
      formData.country,
      formData.city,
      formData.address,
      formData.postalCode,
    ];

    if (requiredFields.some((field) => !field.trim())) {
      setError("Please complete all shipping information.");
      return;
    }

    try {
      setSubmitting(true);

      // Prepare request body according to Swagger
      const orderData = {
        shippingAddress: {
          fullName: formData.fullName.trim(),
          phone: formData.phone.trim(),
          country: formData.country.trim(),
          city: formData.city.trim(),
          address: formData.address.trim(),
          postalCode: formData.postalCode.trim(),
        },
        paymentMethod,
        customerNote: formData.customerNote.trim(),
      };

      console.log("ORDER DATA:", orderData);

      // Send order to backend
      const response = await placeOrder(orderData);

      console.log("ORDER RESPONSE:", response.data);

      // API response: { success, message, order }
      const order = response.data?.order;

      if (!response.data?.success || !order?._id) {
        throw new Error("Order could not be created successfully.");
      }

      // Navigate to Order Success page
      navigate(`/order-success/${order._id}`, {
        replace: true,
        state: { order },
      });

    } catch (err) {
      console.error("PLACE ORDER ERROR:", err);

      setError(
        err.response?.data?.message ||
        err.message ||
        "Something went wrong while placing your order."
      );
    } finally {
      setSubmitting(false);
    }
  };

  // Loading
  if (loading) {
    return (
      <main className="checkout-page">
        <div className="checkout-message">
          Loading your cart...
        </div>
      </main>
    );
  }

  // Cart error
  if (error && !cart) {
    return (
      <main className="checkout-page">
        <div className="checkout-message checkout-error">
          {error}
        </div>
      </main>
    );
  }

  // Empty cart
  if (!cart?.items?.length) {
    return (
      <main className="checkout-page">
        <div className="checkout-empty">
          <h1>Your cart is empty</h1>
          <p>Add some products before proceeding to checkout.</p>
        </div>
      </main>
    );
  }

  return (
    <main className="checkout-page">
      <div className="checkout-container">

        <header className="checkout-header">
          <span className="checkout-eyebrow">
            YOUR PURCHASE
          </span>

          <h1>Checkout</h1>

          <p>
            Complete your shipping information to place your order.
          </p>
        </header>

        <form
          onSubmit={handleSubmit}
          className="checkout-layout"
        >
          <div className="checkout-main-column">

            <ShippingForm
              formData={formData}
              onChange={handleFormChange}
            />

            <PaymentMethod
              value={paymentMethod}
              onChange={setPaymentMethod}
            />

            {error && (
              <div
                className="checkout-alert checkout-error"
                role="alert"
              >
                {error}
              </div>
            )}

          </div>

          <aside className="checkout-side-column">

            <OrderSummary
              items={cart.items}
              subtotal={cart.subtotal}
              discount={cart.discountAmount}
              total={cart.total}
            />

            <button
              type="submit"
              className="checkout-submit"
              disabled={submitting}
            >
              {submitting
                ? "Placing Order..."
                : "Place Order"}
            </button>

            <p className="checkout-secure-note">
              Your order total will be confirmed by the server.
            </p>

          </aside>
        </form>
      </div>
    </main>
  );
}

export default Checkout;
