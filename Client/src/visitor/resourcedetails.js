import React, { useState, useEffect } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";

function ResourceDetail({ findbyid }) {
    const { id } = useParams();
    const navigate = useNavigate();
    const [resource, setResource] = useState(null);

    useEffect(() => {
        const loadDetails = async () => {
            try {
                const data = await findbyid(id);
                setResource(data);
            } catch (error) {
                console.log("Error loading resource details:", error);
            }
        };
        if (id && findbyid) {
            loadDetails();
        }
    }, [id, findbyid]);

    if (!resource) {
        return (
            <div className="details-container">
                <h1>Loading Resource Details...</h1>
            </div>
        );
    }

    return (
        <div className="details-container">
            <nav className="navbar">
                <div className="nav-links">
                    <Link to="/" style={{ marginRight: "8px" }}>Home</Link>
                    <Link to="/resources" style={{ marginRight: "8px" }}>Resources</Link>
                    <button onClick={() => navigate("/login")}>Admin Login</button>
                </div>
            </nav>

            <h1>Resource Details</h1>

            <div className="details-card">
                <span className="category-badge">{resource.category}</span>
                <h2>{resource.title}</h2>

                <p><strong>Description:</strong> {resource.description}</p>
                <p><strong>Contact Number:</strong> {resource.contactnumber || resource.contactNumber}</p>

                <p>
                    <strong>Website:</strong>{" "}
                    <a
                        href={resource.websitelink || resource.websiteLink}
                        target="_blank"
                        rel="noreferrer"
                    >
                        {resource.websitelink || resource.websiteLink || "Visit Website"}
                    </a>
                </p>

                <p>
                    <strong>Date Added:</strong>{" "}
                    {(resource.dateadded || resource.dateAdded)?.substring(0, 10)}
                </p>

                <button onClick={() => navigate("/resources")}>
                    Back to Resources
                </button>
            </div>
        </div>
    );
}

export default ResourceDetail;
