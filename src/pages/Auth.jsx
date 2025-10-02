import React from "react";
import axios from "axios";
import Header from "../components/Header";
import Footer from "../components/Footer";
import { useAuth } from "../context/AuthContext";
import { FaUserCircle } from "react-icons/fa";
import { useEffect, useState } from "react";

const API = "http://localhost:5000/api/auth";
const fmt = new Intl.NumberFormat("en-US", { style: "currency", currency: "USD" });

export default function Auth() {
  const { token, user, login, logout } = useAuth();
  const [mode, setMode] = useState("login"); // "login" | "register"
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [message, setMessage] = useState("");
  const [orders, setOrders] = useState([]);

  useEffect(() => {
    const t = localStorage.getItem("token");
    if (!t) return;
    axios
      .get("http://localhost:5000/api/orders/my", {
        headers: { Authorization: `Bearer ${t}` },
      })
      .then(({ data }) => setOrders(data.orders || []))
      .catch(() => setOrders([]));
  }, [token]);

  const onSubmit = async (e) => {
    e.preventDefault();
    setMessage("");
    try {
      if (mode === "register") {
        const res = await axios.post(`${API}/register`, { email, password });
        setMessage(res.data.message || "Registered successfully");
        setMode("login");
      } else {
        const res = await axios.post(`${API}/login`, { email, password });
        login(res.data.token);
        setMessage("Login successful!");
        setEmail("");
        setPassword("");
      }
    } catch (err) {
      setMessage(err.response?.data?.message || `Error during ${mode}`);
    }
  };

  // מחובר — איזור אישי מעוצב
  if (token) {
    return (
      <>
        <Header title="איזור אישי" bg="bg-secondary" color="text-white" />
        <div className="container my-4" style={{ minHeight: "70vh" }}>
          {/* כותרת + התנתקות בשורה אחת */}
          <div className="d-flex align-items-center justify-content-between mb-2">
            <h1 className="h4 mb-0 d-flex align-items-center gap-2">
              <FaUserCircle size={28} />
              Personal area
              <small className="text-muted fw-normal">
                {user?.email ? `(${user.email})` : ""}
              </small>
            </h1>
            <button className="btn btn-outline-danger btn-sm" onClick={logout}>
              log out
            </button>
          </div>

          {/* שורת הסבר */}
          <p className="text-muted mb-4">
            Here you can manage your account and see your order history.
          </p>

          {/* היסטוריית רכישות */}
          <div className="card p-3">
            <h5 className="mb-3">Order history</h5>

            {orders.length === 0 ? (
              <p className="text-muted mb-0">No orders yet</p>
            ) : (
              <div className="accordion" id="ordersAccordion">
                {orders.map((o, i) => {
                  const collapseId = `collapse-${o._id}`;
                  const headingId = `heading-${o._id}`;
                  const created = new Date(o.createdAt);

                  return (
                    <div className="accordion-item mb-2" key={o._id}>
                      <h2 className="accordion-header" id={headingId}>
                        <button
                          className="accordion-button collapsed d-flex align-items-center gap-3"
                          type="button"
                          data-bs-toggle="collapse"
                          data-bs-target={`#${collapseId}`}
                          aria-expanded="false"
                          aria-controls={collapseId}
                        >
                          <span className="badge bg-secondary">{i + 1}</span>
                          <strong>
                            {created.toLocaleDateString()}{" "}
                            {created.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })}
                          </strong>
                          <span className="ms-auto d-flex align-items-center gap-2">
                            <span className="badge bg-success text-uppercase">{o.status || "PAID"}</span>
                            <span className="fw-semibold">{fmt.format(o.total)}</span>
                          </span>
                        </button>
                      </h2>

                      <div
                        id={collapseId}
                        className="accordion-collapse collapse"
                        aria-labelledby={headingId}
                        data-bs-parent="#ordersAccordion"
                      >
                        <div className="accordion-body">
                          {/* פריטי ההזמנה */}
                          <div className="row g-3">
                            {o.items.map((it, k) => (
                              <div className="col-12 col-sm-6 col-lg-4" key={k}>
                                <div className="card h-100 shadow-sm">
                                  <img
                                    src={it.image || "https://via.placeholder.com/400x250?text=Dessert"}
                                    alt={it.name}
                                    className="card-img-top object-fit-cover"
                                    style={{ height: 180 }}
                                    onError={(e) =>
                                    (e.currentTarget.src =
                                      "https://via.placeholder.com/400x250?text=Dessert")
                                    }
                                  />
                                  <div className="card-body">
                                    <h6 className="card-title mb-2">{it.name}</h6>
                                    <div className="d-flex justify-content-between small">
                                      <span className="text-muted">count:  {it.quantity}</span>
                                      <span className="fw-semibold">{fmt.format(it.price)}</span>
                                    </div>
                                  </div>
                                </div>
                              </div>
                            ))}
                          </div>

                          <hr className="my-3" />
                          <div className="d-flex flex-wrap gap-2 justify-content-between align-items-center">
                            <small className="text-muted">Order ID: {o._id}</small>
                            <div className="fw-bold">
                              total sum {fmt.format(o.total)}</div>
                          </div>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        </div>
        <Footer />
      </>
    );
  }

  // לא מחובר — טופס משולב: התחברות/הרשמה
  return (
    <>
      <Header title="התחברות / הרשמה" bg="bg-secondary-subtle" color="text-dark" />
      <div className="container mt-5" style={{ maxWidth: 420, minHeight: "70vh" }}>
        <div className="d-flex mb-4" dir="rtl">
          <button
            className={`btn me-2 ${mode === "login" ? "btn-success" : "btn-outline-success"}`}
            onClick={() => setMode("login")}
          >
            login
          </button>
          <button
            className={`btn ${mode === "register" ? "btn-primary" : "btn-outline-primary"}`}
            onClick={() => setMode("register")}
          >
            register
          </button>
        </div>

        <h2 className="mb-3">{mode === "login" ? "Login" : "Register"}</h2>

        <form onSubmit={onSubmit}>
          <div className="mb-3">
            <label>Email</label>
            <input
              type="email"
              className="form-control"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
          </div>

          <div className="mb-3">
            <label>Password</label>
            <input
              type="password"
              className="form-control"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />
          </div>

          <button type="submit" className={`btn w-100 ${mode === "login" ? "btn-success" : "btn-primary"}`}>
            {mode === "login" ? "Login" : "Register"}
          </button>
        </form>

        {message && <p className="mt-3">{message}</p>}
      </div>
      <Footer />
    </>
  );
}
