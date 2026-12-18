const express = require("express");
const mongoose = require("mongoose");

const app = express();
const PORT = 5000;

// 2. JSON Middleware
app.use(express.json());

// 3. Connect to MongoDB
mongoose.connect("mongodb://localhost:27017/Women-Safty-Management")
.then(() => {
    console.log("MongoDB connected successfully!");

    app.listen(PORT, () => {
        console.log(`Server running on port ${PORT}`);
    });
})
.catch(err => console.log(err));

// 4. Create Resource Schema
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
    name:String,
    email:String, 
    password:String,
    role:String

}, {
    timestamps: true
});

const Admin = mongoose.model("Admin", adminSchema);

//  Health Check
app.get("/", (req, res) => {
    res.send("Women Safty Management app is running successfully with MongoDB.");
});

// 1. Add admin
app.post("/resources", async (req, res) => {
    const admin = new Admin(req.body);
    const result = await admin.save();

    console.log(result);
    res.send("Resource saved successfully");
});

// 2. Fetch All Resources
app.get("/resources", async (req, res) => {
    const output = await Resource.find();
    res.send(output);
});

// 4. Fetch Resource by ID
app.get("/resources/:id", async (req, res) => {
    const resource = await Resource.findById(req.params.id);
    if (!resource) {
        return res.status(404).json({
            error: "Resource not found"
        });
    }
    res.send(resource);
});
// 5. DeleteResource by ID
app.delete("/resources/:id", async (req, res) => {
    try {
        const result = await Resource.findByIdAndDelete(req.params.id);

        if (!result) {
            return res.status(404).json({
                error: "Resource not found"
            });
        }

        res.status(200).json({
            message: "Resource deleted successfully"
        });

    } catch (error) {
        res.status(500).json({
            error: error.message
        });
    }
});

//6. PATCH Resource by ID
app.patch("/resources/:id", async(req,res)=>{
    const updatedResource = await Resource.findByIdAndUpdate(req.params.id, {$set: req.body},
{new: true});
try{
if (!updatedResource) {
            return res.status(404).json({
                error: "Resource not found"
            });
        }
        console.log(updatedResource);
        res.status(200).json(updatedResource);

    } catch (error) {
        res.status(500).json({
            error: error.message
        });
    }
});

//7.Get by data by the category

app.get("/resourcesbyCategory", async (req, res) => {
    try {
        const category = req.query.category;

        if (!category) {
            return res.status(400).json({
                error: "Missing required query parameter: category"
            });
        }
        const result = await Resource.find({ category: category }); //where status=incomingValue
        console.log("Filtered resource:", result);
       res.json(result);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

//8.get using Search resources by title

app.get("/resourcebyTitle", async (req, res) => {
    try {
        const Title = req.query.title;
        if (!Title) {
            return res.status(400).json({
                error: "Missing required query parameter:"+Title
            });
        }
        const result = await Resource.find({ title: Title });
        console.log("Filtered resources:", result);
        res.json(result);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});