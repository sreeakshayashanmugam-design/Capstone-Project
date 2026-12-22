import { useNavigate, useParams } from 'react-router-dom';
import { useState, useEffect } from 'react';

function EditResource({ findbyid, updateResources }) {
    const { id } = useParams();
    const navigate = useNavigate();
    const [title, setTitle] = useState("");
    const [category, setCategory] = useState("Rights");
    const [description, setDescription] = useState("");
    const [contactnumber, setContactNumber] = useState("");
    const [websitelink, setWebsitelink] = useState("");
    const [dateAdded, setDateAdded] = useState("");

    useEffect(() => {
        const loadResource = async () => {
            try {
                const resource = await findbyid(id);

                setTitle(resource.title || "");
                setCategory(resource.category || "Rights");
                setDescription(resource.description || "");
                setContactNumber(resource.contactNumber || resource.contactnumber || "");
                setWebsitelink(resource.websiteLink || resource.websitelink || "");
                setDateAdded(resource.dateAdded?.substring(0, 10) || "");
            } catch (error) {
                console.log(error.response?.data);
            }
        };
        loadResource();
    }, [id, findbyid]);

    const handleSubmit = async (event) => {
        event.preventDefault();

        const updatedResource = {

            title,
            category,
            description,
            contactnumber: Number(contactnumber),
            websitelink,
            dateadded: dateAdded

        };

        await updateResources(id, updatedResource);
        navigate("/dashboard");
    };

    return (
        <div>
            <center>
                <h1>Women Portal</h1>
                <h2>Edit Resource</h2>
            </center>
            <form className="add-resource-form" onSubmit={handleSubmit}>
                <label>Resource Title</label>
                <input type="text" value={title} onChange={(event) => setTitle(event.target.value)} required />
                <br />
                <label>Resource Category</label>
                <select value={category} onChange={(event) => setCategory(event.target.value)}>
                    <option value="Rights">Rights</option>
                    <option value="Scheme">Scheme</option>
                    <option value="Helpline">Helpline</option>
                    <option value="Organization">Organization</option>
                </select>
                <br />
                <label>Resource Description</label>
                <input type="text" value={description} onChange={(event) => setDescription(event.target.value)} />
                <br />
                <label>Contact Number</label>
                <input type="tel" value={contactnumber} onChange={(event) => setContactNumber(event.target.value)} />
                <br />
                <label>Website Link</label>
                <input type="url" value={websitelink} onChange={(event) => setWebsitelink(event.target.value)} />
                <br />
                <label>Date Added</label>
                <input type="date" value={dateAdded} onChange={(event) => setDateAdded(event.target.value)} />
                <br />
                <button type="submit">Update Resource</button>
                <button type="button" onClick={() => navigate("/dashboard")}>Cancel</button>
            </form>
        </div>
    );
}

export default EditResource;
