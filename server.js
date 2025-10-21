const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");

const app = express();
const port = 5000;

app.use(express.json());

// instruction: setup cors
app.use(cors());

// instruction: setup MongoDB Connection
async function connectToMongoDB() {
    try {
        // wait for the MongoDB to connect
        await mongoose.connect("mongodb://localhost:27017" + "/mock1");
        console.log("MongoDB is Connected");
    } catch (error) {
        console.log(error);
    }
}

connectToMongoDB();

// instruction: setup routes
app.get("/", (req, res) => {
    res.send("Good luck!");
});
app.use("/instructors", require("./routes/instructors"));
app.use("/courses", require("./routes/courses"));

// Server listening
app.listen(port, () => console.log(`Server started on port ${port}`));