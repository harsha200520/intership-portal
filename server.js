const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");

const app = express();
app.use(cors());
app.use(express.json());

// CONNECT DB
mongoose.connect("mongodb://127.0.0.1:27017/internshipDB")
.then(() => console.log("MongoDB Connected"))
.catch(err => console.log(err));

// MODEL
const Student = mongoose.model("Student", {
  name: String,
  email: String,
  phone: String,
  course: String
});

// ROUTES

app.post("/register", async (req, res) => {
  const student = new Student(req.body);
  await student.save();
  res.send("Registered");
});

app.get("/students", async (req, res) => {
  const data = await Student.find();
  res.json(data);
});

app.listen(5000, () => console.log("Server running on 5000"));