require("dotenv").config();

const express = require("express");
const app = express();
const cors = require("cors");
const path = require("path");

const PORT = process.env.PORT || 3000;

app.use(cors());
app.use(express.urlencoded({ extended: true }));
app.use(express.static(path.join(__dirname, "../public")));

const messages = [];

app.get("/", (req, res) => {
  res.sendFile(path.join(__dirname, "../index.html"));
});

app.post("/form", (req, res) => {
  const { name, email, message } = req.body;
  messages.push({ name, email, message });
  console.log(messages);
  res.status(200).send("Message sent successfully");
  res.redirect("/");
});

app.listen(PORT, (error) => {
  if (error) throw error;
  console.log(`Server running on port ${PORT}`);
});
