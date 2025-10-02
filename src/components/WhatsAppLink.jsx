import React from "react";

const WhatsAppLink = () => {
  const phone = "972532781781"; 
  const message = "Hello, I’m interested in ordering a dessert!"; 

  return (
    <a
      href={`https://wa.me/${phone}?text=${encodeURIComponent(message)}`}
      target="_blank"
      rel="noopener noreferrer"
      style={{
        position: "fixed",
        bottom: "20px",
        right: "20px",
        backgroundColor: "#25D366",
        color: "white",
        borderRadius: "50%",
        width: "60px",
        height: "60px",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        fontSize: "30px",
        boxShadow: "0 4px 6px rgba(0,0,0,0.2)",
        zIndex: 1000,
        textDecoration: "none"
      }}
    >
      <i className="bi bi-whatsapp"></i>
    </a>
  );
};

export default WhatsAppLink;
