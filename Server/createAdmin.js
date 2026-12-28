const mongoose = require("mongoose");
const bcrypt = require("bcrypt");

async function createAdmin() {
    await mongoose.connect(
        "mongodb+srv://demo:2VnjRq23lpjQgHue@cluster0.bhbqaob.mongodb.net/Women-Safty-Management"
    );

    const Admin = mongoose.model("Admin", new mongoose.Schema({
        name: String,
        email: String,
        password: String,
        role: String
    }, { timestamps: true }));

    const hashedPassword = await bcrypt.hash("123456", 10);

    await Admin.updateOne(
        { role: "admin" },
        {
            $set: {
                name: "Portal Admin",
                email: "akshaya@gmail.com",
                password: hashedPassword,
                role: "admin"
            }
        },
        { upsert: true }
    );

    console.log("Admin account updated successfully!");

    await mongoose.disconnect();
}

createAdmin().catch(console.error);
