import React, { useState } from "react";
import axios from "axios";
import Header from "../components/Header";
import Footer from "../components/Footer";

const Register = () => {
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [message, setMessage] = useState("");

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            const res = await axios.post("http://localhost:5000/api/auth/register", {
                email,
                password,
            });
            setMessage(res.data.message);
        } catch (err) {
            setMessage(err.response?.data?.message || "Error during registration");
        }
    };

    return (
        <>
            <Header title="Register" bg="bg-secondary" color="text-white"/>
            <div className="container mt-5" style={{ maxWidth: "400px", height: '70vh' }}> 
                <h2>Register</h2>
                <form onSubmit={handleSubmit}>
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
                    <button type="submit" className="btn btn-primary w-100">
                        Register
                    </button>
                </form>
                {message && <p className="mt-3">{message}</p>}
            </div>
            <Footer/>
        </>
    );
};

export default Register;
