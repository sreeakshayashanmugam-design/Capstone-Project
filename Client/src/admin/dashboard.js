import { Link, useNavigate } from "react-router-dom";

function AdminDashboard({ resources, deleteResources }) {
    const navigate = useNavigate();

    const handleDelete = async (id) => {
        const confirmDelete = window.confirm(
            "Are you sure you want to delete this resource?"
        );

        if (confirmDelete) {
            await deleteResources(id);
        }
    };



    const showLogin = () => {
        navigate("/login");
    };

    const showAddResource = () => {
        navigate("/add");
    };

    return (
        <div className="dashboard-container">
         <nav className="navbar">
            <h2>Admin Dashboard</h2>
          <div className="nav-links">
              <Link to="/">Home</Link>
              <Link to="/resources">Resources</Link>
              <button onClick={showLogin}>Logout</button>
           </div>
        </nav>
            <div className="dashboard-content">
                <div className="dashboard-cards">
                    <div className="dashboard-card">
                        <h3>Total Resources</h3>
                        <h1>{resources.length}</h1>
                    </div>

                    <div className="dashboard-card add-resource-card" onClick={showAddResource}>
                        <button type="button">Add New Resource</button>
                        <p>Click here to add a resource</p>
                    </div>
                </div>

                <div className="dashboard-table-section">
                    <div className="table-heading">
                        <h2>Resources</h2>
                        <button onClick={showAddResource}>Add Resource</button>
                    </div>

                    <table className="resource-table">
                        <thead>
                            <tr>
                                <th>Title</th>
                                <th>Category</th>
                                <th>Description</th>
                                <th>Contact Number</th>
                                <th>Website Link</th>
                                <th>Date Added</th>
                                <th>Actions</th>
                            </tr>
                        </thead>

                        <tbody>
                            {resources.map((resource) => (
                                <tr key={resource._id}>
                                    <td>{resource.title}</td>
                                    <td>{resource.category}</td>
                                    <td>{resource.description}</td>
                                    <td>{resource.contactNumber || resource.contactnumber}</td>
                                    <td>{resource.websiteLink || resource.websitelink}</td>
                                    <td>{resource.dateAdded?.substring(0, 10)}</td>

                                    <td>
                                        <button className="edit-button" onClick={() => navigate(`/edit/${resource._id}`)}>
                                            Edit
                                        </button>
                                        <button className="delete-button" onClick={() => handleDelete(resource._id)}>
                                            Delete
                                        </button>
                                    </td>
                                </tr>
                            ))}

                            {resources.length === 0 && (
                                <tr>
                                    <td colSpan="7">No resources available.</td>
                                </tr>
                            )}
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    );
}

export default AdminDashboard;
