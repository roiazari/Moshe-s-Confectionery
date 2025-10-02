import { BrowserRouter, Route, Routes } from "react-router-dom";
import "./App.css";
import Home from "./pages/Home";
import Gallery from "./pages/Gallery";
import ContuctUs from "./pages/ContuctUs";
import Cart from "./pages/Cart";
import { Elements } from "@stripe/react-stripe-js";
import { loadStripe } from "@stripe/stripe-js";
import Auth from "./pages/Auth"; // 👈 החדש
import RandomDessertCard from "./pages/RandomDessertCard";
import WhatsAppLink from "./components/WhatsAppLink";
import HeaderBar from "./components/HeaderBar";
import AccessibilityWidget from "./components/AccessibilityWidget";
import AccessibilityStatement from "./pages/AccessibilityStatement";
import AuthProvider from "./context/AuthContext"; // 👈 הספק
import RequireAuth from "./components/RequireAuth";

const stripePromise = loadStripe("pk_test_51PiCum2LQBedMqMYttNafRBwxEDEBGSITHKF2wILNKbyWIBnU7xIpzIDbKT3Eo68eGU395h4czxXZNvgjT90KWCg00uFZiz7Iq");

function App() {
  return (
    <>
      <AuthProvider>
        <HeaderBar />
        <BrowserRouter>
          <Elements stripe={stripePromise}>
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/gallery" element={<Gallery />} />
              <Route path="/contactUs" element={<ContuctUs />} />
              <Route path="/randomDessert" element={<RandomDessertCard />} />
              <Route
                path="/cart"
                element={
                  <RequireAuth>
                    <Cart />
                  </RequireAuth>
                }
              />
              <Route path="/auth" element={<Auth />} /> {/* 👈 דף מאוחד */}
              <Route path="/accessibility" element={<AccessibilityStatement />} />
            </Routes>
          </Elements>
        </BrowserRouter>
        <WhatsAppLink />
        <AccessibilityWidget />
      </AuthProvider>
    </>
  );
}
export default App;
