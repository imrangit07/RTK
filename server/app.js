const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors")

const app = express();
mongoose.connect("mongodb://localhost:27017/Katyayani").then(() => { console.log("MongooDB connection established") })
const RTKSchema = new mongoose.Schema({
    name: { type: String },
    last: { type: String },
    age: { type: String },
})

const RTK = mongoose.model("RTK", RTKSchema);



app.use(cors());
app.use(express.json());
app.use(express.urlencoded());

app.post("/add", async (req, res) => {
    const { name, last, age } = req.body;
    const data = await RTK.create({
        name, last, age
    })
    res.status(200).json({ success: true, data: data })
})

app.get("/get", async (req, res) => {
    try {
        const data = await RTK.find();
        res.status(200).json({ success: true, data })
    } catch (error) {
        res.status(500).json({ success: false, error })
    }
})
app.delete("/delete", async (req, res) => {
    const { id}  = req.query;

    const deleted = await RTK.findByIdAndDelete(id);

    if (!deleted) {
        return res.status(404).json({ success: false, message: "User not found" });
    }

    res.json({ success: true, message: "User deleted" });
});
app.put("/update/:id", async (req, res) => {
    const { id } = req.params;
    const { name, last, age } = req.body;

    const updated = await RTK.findByIdAndUpdate(
        id,
        { name, last, age },
        { new: true }
    );

    if (!updated) {
        return res.status(404).json({ success: false, message: "User not found" });
    }

    res.json({ success: true, data: updated });
});



app.listen(3000, () => {
    console.log('Server is running on port 3000');
})