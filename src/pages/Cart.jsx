import React, { useState, useEffect } from 'react';
import Header from '../components/Header';
import Footer from '../components/Footer';
import TableRow from '../components/TableRow';
import CheckoutForm from '../components/CheckoutForm';
import { useLocation, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const Cart = () => {

  const { token } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  useEffect(() => {
    if (!token) {
      navigate("/auth", { replace: true, state: { from: location } });
    }
  }, [token, navigate, location]);
  const [cart, setCart] = useState([]);
  const [showModal, setShowModal] = useState(false);

  useEffect(() => {
    const storedCart = JSON.parse(localStorage.getItem('cart')) || [];
    setCart(storedCart);
  }, []);

  const removeItem = (indexToRemove) => {
    const newCart = cart.filter((item, index) => index !== indexToRemove);
    setCart(newCart);
    localStorage.setItem('cart', JSON.stringify(newCart));
    window.dispatchEvent(new Event('cartUpdated'));
  };

  const updateQuantity = (index, newQuantity) => {
    const newCart = [...cart];
    if (newQuantity <= 0) {
      removeItem(index);
    } else {
      newCart[index].quantity = newQuantity;
      setCart(newCart);
      localStorage.setItem('cart', JSON.stringify(newCart));
      window.dispatchEvent(new Event('cartUpdated'));
    }
  };
  const total = cart.reduce((sum, item) => {
    const price = parseFloat(item.price.replace('$', '')) || 0;
    return sum + (price * item.quantity);
  }, 0);

  return (
    <>
      <Header title="My Cart" bg="bg-dark" color="text-danger" />
      <main className="container my-5" style={{ height: '70vh' }}>
        <h2 className="text-center mb-4">Shopping Cart</h2>
        <table className="table table-striped w-75 mx-auto">
          <thead>
            <tr>
              <th scope="col">#</th>
              <th scope="col">Product</th>
              <th scope="col">Price</th>
              <th scope="col">Quantity</th>
              <th scope="col">Remove</th>
            </tr>
          </thead>
          <tbody>
            {cart.length > 0 ? (
              cart.map((item, index) => (
                <TableRow
                  key={index}
                  item={item}
                  index={index}
                  onDelete={removeItem}
                  onUpdateQuantity={updateQuantity}
                />
              ))
            ) : (
              <tr>
                <td colSpan="5" className="text-center">
                  Your cart is empty.
                </td>
              </tr>
            )}
          </tbody>
          <tfoot>
            <tr>
              <td colSpan="3" className="text-end fw-bold">
                Total:
              </td>
              <td colSpan="2" className="fw-bold">${total.toFixed(2)}</td>
            </tr>
          </tfoot>
        </table>

        {cart.length > 0 && (
          <div className="text-center mt-4">
            <button
              className="btn btn-primary btn-lg"
              onClick={() => setShowModal(true)}
            >
              Pay Now!
            </button>
          </div>
        )}
        {showModal && (
          <div
            className="modal fade show d-block"
            style={{ backgroundColor: 'rgba(0,0,0,0.5)' }}
          >
            <div className="modal-dialog modal-dialog-centered">
              <div className="modal-content p-4">
                <div className="modal-header">
                  <h5 className="modal-title">Payment details</h5>
                  <button
                    className="btn-close"
                    onClick={() => setShowModal(false)}
                  ></button>
                </div>
                <div className="modal-body">
                  <CheckoutForm amount={total} onClose={() => setShowModal(false)} />
                </div>
              </div>
            </div>
          </div>
        )}
      </main>
      <Footer />
    </>
  );
};

export default Cart;
