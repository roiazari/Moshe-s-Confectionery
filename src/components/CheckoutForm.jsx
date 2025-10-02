import React, { useState } from "react";
import { CardElement, useStripe, useElements } from "@stripe/react-stripe-js";
import axios from "axios";

const API = "http://localhost:5000";
const CheckoutForm = ({ amount, onClose }) => {
  const stripe = useStripe();
  const elements = useElements();

  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);

  const getCartItems = () => {
    const cart = JSON.parse(localStorage.getItem("cart")) || [];

    // עוזרים לשליפת שם/תמונה ממבנים שונים
    const extractName = (it) =>
      it.name ??
      it.title ??
      it.productName ??
      it.dessertName ??
      it.label ??
      it.product_title ??
      "Dessert";

    const extractImage = (it) =>
      it.image ??
      it.img ??
      it.imageUrl ??
      it.thumbnail ??
      it.url ??
      "";

    const extractPrice = (it) => {
      // אצלך המחיר בעגלה הוא מחרוזת "$7.50" -> ממירים למספר
      const p = typeof it.price === "string" ? it.price.replace("$", "") : it.price;
      return Number(p) || 0;
    };

    return cart.map((it) => ({
      productId: it.id || it._id || "",
      name: extractName(it),
      price: extractPrice(it),
      quantity: it.quantity || 1,
      image: extractImage(it),
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!stripe || !elements) return;
    setLoading(true);

    try {
      const token = localStorage.getItem("token");
      const items = getCartItems();
      const currency = "usd";

      // 1) בקשה לשרת ליצירת PaymentIntent
      const { data: intent } = await axios.post(
        `${API}/api/checkout/create-intent`,
        { items, currency },
        { headers: { Authorization: `Bearer ${token}` } }
      );

      const cardElement = elements.getElement(CardElement);

      // 2) אישור התשלום בצד לקוח
      const { paymentIntent, error } = await stripe.confirmCardPayment(
        intent.clientSecret,
        { payment_method: { card: cardElement } }
      );

      if (error) {
        alert(error.message || "Payment error");
        setLoading(false);
        return;
      }

      if (paymentIntent.status === "succeeded") {
        // 3) שמירת הזמנה בשרת
        const total = items.reduce((s, it) => s + it.price * it.quantity, 0);
        await axios.post(
          `${API}/api/orders`,
          {
            paymentIntentId: paymentIntent.id,
            items,
            total,
            currency
          },
          { headers: { Authorization: `Bearer ${token}` } }
        );

        // 4) ניקוי עגלה + UI
        localStorage.removeItem("cart");
        window.dispatchEvent(new Event("cartUpdated"));
        setSuccess(true);

        setTimeout(() => {
          setSuccess(false);
          onClose();
        }, 1800);
      }
    } catch (err) {
      console.error(err);
      alert(err.response?.data?.message || "Something went wrong");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div>
      <form onSubmit={handleSubmit}>
        <h5 className="mb-3">Amount to Pay: ${amount.toFixed(2)}</h5>
        <CardElement className="form-control p-2" />
        <button
          type="submit"
          className="btn btn-success mt-3 w-100"
          disabled={!stripe || loading}
        >
          {loading ? "Processing..." : "Pay Now"}
        </button>
      </form>

      {success && (
        <div
          className="position-fixed top-50 start-50 translate-middle bg-success text-white p-4 rounded shadow"
          style={{ zIndex: 9999 }}
        >
          <h5 className="mb-0">Payment Successful!</h5>
        </div>
      )}
    </div>
  );
};

export default CheckoutForm;
