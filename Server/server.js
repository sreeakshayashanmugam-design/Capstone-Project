const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");

const app = express();
const PORT = process.env.PORT || 5000;

// 1. Middleware
app.use(cors({
    origin: "https://women-safety-portal-seven.vercel.app",
    credentials: true}));
app.use(express.json());

// 2. Connect to MongoDB
mongoose.connect(process.env.MONGO_URI)
    .then(() => {
        console.log("MongoDB connected successfully!");
        app.listen(PORT, () => {
            console.log(`Server running on port ${PORT}`);
        });
    })
    .catch(err => console.log(err));
// 3. Schemas & Models
const resourceSchema = new mongoose.Schema({
    title: String,
    category: String,
    description: String,
    contactnumber: Number,
    websitelink: String,
    dateadded: Date
}, {
    timestamps: true
});

const Resource = mongoose.model("Resource", resourceSchema);

const adminSchema = new mongoose.Schema({
    name: String,
    email: String,
    password: String,
    role: String
}, {
    timestamps: true
});

const Admin = mongoose.model("Admin", adminSchema);

// Health Check
app.get("/", (req, res) => {
    res.send("Women Safety Management app is running successfully with MongoDB.");
});

// 1. Add Resource (Fixed: uses Resource model and returns saved JSON)
app.post("/resources", async (req, res) => {
    try {
        const resource = new Resource(req.body);
        const result = await resource.save();
        console.log("Saved resource:", result);
        res.status(201).json(result);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

// 2. Fetch All Resources
app.get("/resources", async (req, res) => {
    try {
        const output = await Resource.find();
        res.json(output);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

// 3. Fetch Resource by ID
app.get("/resources/:id", async (req, res) => {
    try {
        const resource = await Resource.findById(req.params.id);
        if (!resource) {
            return res.status(404).json({ error: "Resource not found" });
        }
        res.json(resource);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

// 4. Delete Resource by ID
app.delete("/resources/:id", async (req, res) => {
    try {
        const result = await Resource.findByIdAndDelete(req.params.id);
        if (!result) {
            return res.status(404).json({ error: "Resource not found" });
        }
        res.status(200).json({ message: "Resource deleted successfully" });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

// 5. Update Resource by ID
app.patch("/resources/:id", async (req, res) => {
    try {
        const updatedResource = await Resource.findByIdAndUpdate(
            req.params.id,
            { $set: req.body },
            { new: true }
        );
        if (!updatedResource) {
            return res.status(404).json({ error: "Resource not found" });
        }
        console.log("Updated resource:", updatedResource);
        res.status(200).json(updatedResource);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

// 6. Filter Resources by Category
app.get("/resourcesbyCategory", async (req, res) => {
    try {
        const category = req.query.category;
        if (!category) {
            return res.status(400).json({
                error: "Missing required query parameter: category"
            });
        }
        const result = await Resource.find({ category: category });
        res.json(result);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

// 7. Search Resources by Title (Case-insensitive partial match)
app.get("/resourcebyTitle", async (req, res) => {
    try {
        const title = req.query.title;
        if (!title) {
            return res.status(400).json({
                error: "Missing required query parameter: title"
            });
        }
        const result = await Resource.find({
            title: { $regex: title, $options: "i" }
        });
        res.json(result);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});
const bcrypt = require("bcrypt");

// Admin Login
app.post("/adminlogin", async (req, res) => {
    try {
        const { email, password } = req.body;

        if (!email || !password) {
            return res.status(400).json({
                message: "Email and password are required"
            });
        }

        const admin = await Admin.findOne({
            email: email.trim().toLowerCase(),
            role: "admin"
        });

        if (!admin) {
            return res.status(401).json({
                message: "Invalid email or password"
            });
        }

        const isMatch = await bcrypt.compare(
            password,
            admin.password
        );

        if (!isMatch) {
            return res.status(401).json({
                message: "Invalid email or password"
            });
        }

        res.status(200).json({
            message: "Login successful",
            admin: {
                id: admin._id,
                name: admin.name,
                email: admin.email,
                role: admin.role
            }
        });

    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
});
