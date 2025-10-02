import React, { useState, useEffect } from "react";
import { NavLink } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

const Header = () => {
  const [cartCount, setCartCount] = useState(0);
  const [open, setOpen] = useState(false); // 👈 מצב תפריט במובייל
  const { token } = useAuth();

  const calculateCartCount = () => {
    const cart = JSON.parse(localStorage.getItem("cart")) || [];
    const totalItems = cart.reduce((total, item) => total + item.quantity, 0);
    setCartCount(totalItems);
  };

  useEffect(() => {
    calculateCartCount();
    window.addEventListener("cartUpdated", calculateCartCount);
    return () => window.removeEventListener("cartUpdated", calculateCartCount);
  }, []);

  // סגירת התפריט בלחיצה על לינק (במובייל)
  const onNavClick = () => setOpen(false);

  return (
    <header
      style={{ background: "linear-gradient(135deg, #ffdde1, #ee9ca7)" }}
      className="site-header"
    >
      <div className="container position-relative">
        {/* כפתור בורגר – מוצג רק במובייל ע"י CSS */}
        <button
          className={`burger ${open ? "is-open" : ""}`}
          aria-label="Toggle menu"
          aria-expanded={open}
          onClick={() => setOpen((v) => !v)}
        >
          <span />
          <span />
          <span />
        </button>

        {/* הניווט המקורי שלך – רק עטפתי במחלקה כדי לשלוט ברספונסיביות */}
        <nav
          className={`main-nav w-75 d-flex justify-content-around rounded-top-3 mx-auto p-4 ${
            open ? "open" : ""
          }`}
          onClick={onNavClick}
        >
          <NavLink to="/" className="link text-decoration-none">
            Home
          </NavLink>
          <NavLink to="/gallery" className="link text-decoration-none">
            Gallery
          </NavLink>
          <NavLink to="/contactUs" className="link text-decoration-none">
            Contact Us
          </NavLink>
          <NavLink to="/randomDessert" className="link linkRandom text-decoration-none">
            Random Dessert
          </NavLink>

          <NavLink to="/auth" className="link text-decoration-none">
            {token ? (
              <>
                <i className="bi bi-person-circle me-1"></i>Personal Area
              </>
            ) : (
              "Login / Register"
            )}
          </NavLink>

          <NavLink to="/cart" className="link text-decoration-none position-relative">
            <i className="bi bi-cart"></i>
            {cartCount > 0 && (
              <span className="badge rounded-pill bg-danger position-absolute top-0 start-100 translate-middle">
                {cartCount}
              </span>
            )}
          </NavLink>
        </nav>
      </div>
    </header>
  );
};

export default Header;
