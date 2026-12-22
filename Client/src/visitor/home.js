import React from "react";
import { Link, useNavigate } from "react-router-dom";

function Home() {
    const navigate = useNavigate();

    const showLogin = () => {
        navigate("/login");
    };

    const showResources = () => {
        navigate("/resources");
    };

    const showCategoryResources = (category) => {
        navigate("/resources", { state: { selectedCategory: category } });
    };

    return (
        <div>
            <nav className="navbar">
                <div className="nav-links">
                    <Link to="/" style={{ marginRight: "8px" }}>Home</Link>
                    <Link to="/resources" style={{ marginRight: "8px" }}>Resources</Link>
                    <button onClick={showLogin}>Admin Login</button>
                </div>
            </nav>

            <section className="hero-section">
                <h1>Women Safety And Support Awareness Portal</h1>
                <p>Access helpful resources, schemes, and support services — all in one place.</p>                <button onClick={showResources}>Explore Resources →</button>
            </section>

            <section className="feature-section">
                <div className="featured-heading">
                    <h2>Featured Resources</h2>
                    <button onClick={showResources}>View All →</button>
                </div>

                <div className="featured-cards">
                    <h3 onClick={() => showCategoryResources("Rights")}>Women's Rights</h3>
                    <h3 onClick={() => showCategoryResources("Scheme")}>Government Schemes</h3>
                    <h3 onClick={() => showCategoryResources("Helpline")}>Helplines</h3>
                    <h3 onClick={() => showCategoryResources("Organization")}>Support Organizations</h3>
                </div>
            </section>
        </div>
    );
}

export default Home;
