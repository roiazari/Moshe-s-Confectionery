
import Header from '../components/Header';
import Footer from '../components/Footer';

const Home = () => {

    return (
        <>
            <Header title="Home Page" bg="bg-primary" color="text-white" />
            <main className="container my-5">
                <section className="text-center mb-5">
                    <h1 className="display-4 fw-bold text-danger">Welcome to the Sweet Kingdom!</h1>
                    <p className="lead text-muted">A rich selection of fresh cakes, desserts, and pastries baked with love every day.</p>
                </section>
                <div id="carouselExampleIndicators" className="carousel slide mb-5" data-bs-ride="carousel">
                    <div className="carousel-indicators">
                        <button type="button" data-bs-target="#carouselExampleIndicators" data-bs-slide-to="0" className="active" aria-current="true" aria-label="Slide 1"></button>
                        <button type="button" data-bs-target="#carouselExampleIndicators" data-bs-slide-to="1" aria-label="Slide 2"></button>
                        <button type="button" data-bs-target="#carouselExampleIndicators" data-bs-slide-to="2" aria-label="Slide 3"></button>
                    </div>
                    <div className="carousel-inner rounded shadow-lg">
                        <div className="carousel-item active">
                            <div
                                className="d-block w-100"
                                style={{
                                    height: "350px",
                                    backgroundImage: "url('./images/bg1.jpg')",
                                    backgroundSize: "cover",
                                    backgroundPosition: "center"
                                }}
                                role="img"
                                aria-label="Rich Chocolate Cake"
                            />

                            <div className="carousel-caption d-none d-md-block bg-dark bg-opacity-50 rounded">
                                <h5>Rich Chocolate Cakes</h5>
                                <p>An unforgettable experience for every chocolate lover.</p>
                            </div>
                        </div>
                        <div className="carousel-item">
                                  <div
                                className="d-block w-100"
                                style={{
                                    height: "350px",
                                    backgroundImage: "url('./images/bg2.jpg')",
                                    backgroundSize: "cover",
                                    backgroundPosition: "center"
                                }}
                                role="img"
                                aria-label="Rich Chocolate Cake"
                            />
                            <div className="carousel-caption d-none d-md-block bg-dark bg-opacity-50 rounded">
                                <h5>Fresh and Special Pastries</h5>
                                <p>Croissants, buns, and pastries that come straight from the oven to you.</p>
                            </div>
                        </div>
                        <div className="carousel-item">
                                  <div
                                className="d-block w-100"
                                style={{
                                    height: "350px",
                                    backgroundImage: "url('./images/bg3.jpg')",
                                    backgroundSize: "cover",
                                    backgroundPosition: "center"
                                }}
                                role="img"
                                aria-label="Rich Chocolate Cake"
                            />
                            <div className="carousel-caption d-none d-md-block bg-dark bg-opacity-50 rounded">
                                <h5>A selection of cookies and individual desserts</h5>
                                <p>A sweet and perfect addition to any event.</p>
                            </div>
                        </div>
                    </div>
                    <button className="carousel-control-prev" type="button" data-bs-target="#carouselExampleIndicators" data-bs-slide="prev">
                        <span className="carousel-control-prev-icon" aria-hidden="true"></span>
                        <span className="visually-hidden">Previous</span>
                    </button>
                    <button className="carousel-control-next" type="button" data-bs-target="#carouselExampleIndicators" data-bs-slide="next">
                        <span className="carousel-control-next-icon" aria-hidden="true"></span>
                        <span className="visually-hidden">Next</span>
                    </button>
                </div>

                {/* Section 2: Product Cards */}
                <h2 className="text-center mb-4 text-danger-emphasis">Our Products</h2>
                <div className="row g-4 mb-5">
                    <div className="col-md-4">
                        <div className="card h-100 shadow-sm border-0">
                            <div
                                className="card-img-top"
                                style={{
                                    height: "350px",
                                    backgroundImage: "url('./images/pic21.jpeg')",
                                    backgroundSize: "cover",
                                    backgroundPosition: "center",
                                    borderTopLeftRadius: ".25rem",
                                    borderTopRightRadius: ".25rem"
                                }}
                                role="img"
                                aria-label="Cheesecake"
                            />

                            <div className="card-body text-center">
                                <h5 className="card-title text-danger">Crumb Cheesecake</h5>
                                <p className="card-text text-muted">A rich cheesecake with vanilla cream, crispy butter pastry crumbs, and high-quality mascarpone.</p>
                               
                            </div>
                        </div>
                    </div>
                    <div className="col-md-4">
                        <div className="card h-100 shadow-sm border-0">
                            <div
                                className="card-img-top"
                                style={{
                                    height: "350px",
                                    backgroundImage: "url('./images/pic7.jpg')",
                                    backgroundSize: "cover",
                                    backgroundPosition: "center",
                                    borderTopLeftRadius: ".25rem",
                                    borderTopRightRadius: ".25rem"
                                }}
                                role="img"
                                aria-label="Cheesecake"
                            />

                            <div className="card-body text-center">
                                <h5 className="card-title text-danger">Colorful Macarons</h5>
                                <p className="card-text text-muted">A luxurious box of macarons in a variety of flavors and colors, a perfect gift for any occasion.</p>
                               
                            </div>
                        </div>
                    </div>
                    <div className="col-md-4">
                        <div className="card h-100 shadow-sm border-0">
                            <div
                                className="card-img-top"
                                style={{
                                    height: "350px",
                                    backgroundImage: "url('./images/pic5.jpg')",
                                    backgroundSize: "cover",
                                    backgroundPosition: "center",
                                    borderTopLeftRadius: ".25rem",
                                    borderTopRightRadius: ".25rem"
                                }}
                                role="img"
                                aria-label="Cheesecake"
                            />

                            <div className="card-body text-center">
                                <h5 className="card-title text-danger">Almond Croissant</h5>
                                <p className="card-text text-muted">A flaky butter croissant filled with almond cream, topped with sliced almonds.</p>
                               
                            </div>
                        </div>
                    </div>
                </div>
                <div className="bg-light p-5 rounded-3 text-center shadow-lg">
                    <h2 className="text-danger-emphasis mb-3">Our Story</h2>
                    <p className="fs-5 text-muted">
                        For years, we have been baking with love, combining traditional recipes with innovation and creativity. We insist on using the finest and freshest ingredients to ensure our products are not only beautiful but also exceptionally delicious. Come and get addicted to the sweetness!
                    </p>
                </div>

                <div className="container my-4 rounded h-50">
                    <div className="ratio ratio-16x9">
                        <video autoPlay muted loop className="w-100 rounded shadow">
                            <source src="./images/vid1.mp4" />
                            הדפדפן שלך לא תומך בתגית video.
                        </video>
                    </div>
                </div>
            </main>
            <Footer />
        </>
    );
};

export default Home;

