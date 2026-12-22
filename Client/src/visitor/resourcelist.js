import { useState, useEffect } from "react";
import { Link, useNavigate, useLocation } from "react-router-dom";

function ResourceList({ resources = [] }) {
    const navigate = useNavigate();
    const location = useLocation();

    const [searchText, setSearchText] = useState("");
    const [selectedCategory, setSelectedCategory] = useState("All");

    useEffect(() => {
        if (location.state?.selectedCategory) {
            setSelectedCategory(location.state.selectedCategory);
        }
    }, [location.state]);

    const showLogin = () => {
        navigate("/login");
    };

    const filteredResources = resources.filter((resource) => {
        const matchesCategory =
            selectedCategory === "All" ||
            resource.category?.trim().toLowerCase() === selectedCategory.toLowerCase();

        const matchesSearch =
            resource.title?.toLowerCase().includes(searchText.toLowerCase()) ||
            resource.description?.toLowerCase().includes(searchText.toLowerCase());

        return matchesCategory && matchesSearch;
    });

    return (
        <div>
            <nav className="navbar">
                <div className="nav-links">
                    <Link to="/" style={{ marginRight: "8px" }}>Home</Link>
                    <Link to="/resources" style={{ marginRight: "8px" }}>Resources</Link>
                    <button onClick={showLogin}>Admin Login</button>
                </div>
            </nav>

            <div className="resources-container">
                <h1>Resources</h1>

                <div className="resources-search">
                    <input
                        type="text"
                        placeholder="Search Resource..."
                        value={searchText}
                        onChange={(e) => setSearchText(e.target.value)}
                    />

                    <select
                        value={selectedCategory}
                        onChange={(e) => setSelectedCategory(e.target.value)}
                    >
                        <option value="All">All Categories</option>
                        <option value="Rights">Women's Rights</option>
                        <option value="Scheme">Government Schemes</option>
                        <option value="Helpline">Helplines</option>
                        <option value="Organization">Support Organizations</option>
                    </select>
                </div>

                <div className="resource-grid">
                    {filteredResources.map((resource) => (
                        <div className="resource-card" key={resource._id}>
                            <div>
                                <span className="category-badge">{resource.category}</span>
                                <h3>{resource.title}</h3>
                                <p>{resource.description}</p>
                            </div>
                            <button
                                className="my-button"
                                onClick={() => navigate(`/resourcedetails/${resource._id}`)}
                            >
                                View Details →
                            </button>
                        </div>
                    ))}

                    {filteredResources.length === 0 && (
                        <p>No resources found for this category or search.</p>
                    )}
                </div>
            </div>
        </div>
    );
}

export default ResourceList;
