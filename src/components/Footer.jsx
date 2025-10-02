import React from 'react'
import { NavLink } from 'react-router-dom'

const Footer = () => {
    return (
        <footer className='p-2' style={{ background: "linear-gradient(135deg, #ffdde1, #ee9ca7)"}}>
            <div className="container text-center">
                <div className="row justify-content-around mb-2">
                    <i className="bi bi-tiktok col-3 fs-1"></i>
                    <i className="bi bi-facebook col-3 fs-1 text-primary-emphasis"></i>
                    <i className="bi bi-instagram col-3 fs-1 text-danger-emphasis"></i>
                </div>

                <div>
                    <NavLink 
                        to="/accessibility" 
                        className=" d-inline-flex align-items-center fw-bold"
                        style={{ color: "#000" }}
                    >
                      
                        <i className="bi bi-universal-access-circle me-2 fs-4"></i>
                        Accessibility Statement
                    </NavLink>
                </div>
            </div>
        </footer>
    )
}

export default Footer
