import React, { useEffect, useState } from "react";
import Card from "../components/Card";
import Header from "../components/Header";
import Footer from "../components/Footer";

const RandomDessertCard = () => {
  const [images, setImages] = useState([]);
  const [currentImage, setCurrentImage] = useState(0);
  const [loading, setLoading] = useState(false);
  const [showCard, setShowCard] = useState(false);
  const [randomDessert, setRandomDessert] = useState(null);
  const [isRunning, setIsRunning] = useState(false);

  const desserts = ["cake", "cookie", "donut", "muffin", "brownie"];

  const startLottery = async () => {
    setLoading(true);
    setShowCard(false);
    setIsRunning(true);

    const chosen = desserts[Math.floor(Math.random() * desserts.length)];
    setRandomDessert(chosen);

    try {
      const res = await fetch(
        `https://pixabay.com/api/?key=31287724-014b9a53531a65dfcc6f72ce5&q=${chosen}&image_type=photo&per_page=5`
      );
      const data = await res.json();
      setImages(data.hits.map((hit) => hit.webformatURL));
      setCurrentImage(0);

      setTimeout(() => {
        setShowCard(true);
        setIsRunning(false);
      }, 7000);
    } catch (err) {
      console.error("Error fetching images:", err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (images.length > 0 && !showCard) {
      const interval = setInterval(() => {
        setCurrentImage((prev) => (prev + 1) % images.length);
      }, 1500);
      return () => clearInterval(interval);
    }
  }, [images, showCard]);

  return (
    <>
      <Header title="Get Random Dessert" bg="bg-danger-subtle" color="text-dark" />
      <main style={{ minHeight: '80vh', padding: '8px' }}>
        <div className="container my-5">
          <div
            className="p-4 rounded shadow text-center"
            style={{
              background: "linear-gradient(135deg, #ffdde1, #ee9ca7)",
              color: "#2c2c2c",
              maxWidth: "600px",
              margin: "0 auto"
            }}
          >
            <h2 className="mb-3 fw-bold">Get a random dessert with Artificial Intelligence!</h2>
            <p style={{ fontSize: "1.1rem" }}>
              This is a special dessert that doesn’t exist yet in our shop,
              and we will create it just for you.
            </p>
          </div>
        </div>
        <div className="d-flex flex-column align-items-center mt-5">
          <button
            className="btn btn-success mb-4"
            onClick={startLottery}
            disabled={isRunning}
          >
            {showCard ? "Try again!" : "Draw now!"}
          </button>

          {loading && <p>Loading...</p>}

          {!loading && images.length > 0 && (
            <>
              {!showCard ? (
                <img
                  src={images[currentImage]}
                  alt="dessert"
                  style={{ width: "300px", height: "300px", objectFit: "cover", borderRadius: "20px" }}
                />
              ) : (
                <Card
                  desert={randomDessert}
                  price={"$" + (Math.floor(Math.random() * 10) + 5)}
                  image={images[0]}
                  ingredients={["flour", "sugar", "eggs"]}
                  description={`The random dessert is: ${randomDessert}`}
                />
              )}
            </>
          )}
        </div>
      </main>

      <Footer />
    </>
  );
};

export default RandomDessertCard;
