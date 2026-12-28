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
                <p>Access helpful resources, schemes, and support services — all in one place.</p>
                <button onClick={showResources}>Explore Resources →</button>
            </section>
            <section className="feature-section">
                <div className="featured-heading">
                    <h2>Featured Resources</h2>
                    <button onClick={showResources}>View All →</button>
                </div>


                 <div className="featured-cards">
                       <button type="button" className="featured-card" onClick={() => showCategoryResources("Rights")}>
                       <span className="card-icon" aria-hidden="true">⚖</span>
                        <h3>Women's Rights</h3>
                        <p>Know your rights. Speak up with confidence.</p>
                      </button>

                     <button type="button" className="featured-card" onClick={() => showCategoryResources("Scheme")}>
                       <span className="card-icon" aria-hidden="true">🏛</span>
                       <h3>Government Schemes</h3>
                       <p>Discover support that can help you move forward.</p>
                      </button>

                    <button type="button" className="featured-card" onClick={() => showCategoryResources("Helpline")}>
                     <span className="card-icon" aria-hidden="true">☎</span>
                        <h3>Helplines</h3>
                           <p>You don’t have to face it alone. Help is a call away.</p>
                     </button>

                     <button type="button" className="featured-card" onClick={() => showCategoryResources("Organization")}>
                      <span className="card-icon" aria-hidden="true">🤝</span>
                      <h3>Support Organizations</h3>
                       <p>Find people and organizations ready to support you.</p>
                     </button>
                </div>
            </section>
        </div>
    );
}

export default Home;
