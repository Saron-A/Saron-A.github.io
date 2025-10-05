require("dotenv").config();

const express = require("express");
const app = express();
const cors = require("cors");
const PORT = process.env.PORT || 3000;

app.use(cors());
app.use(express.urlencoded({ extended: true }));

const messages = [];

app.post("/form", (req, res) => {
  const { name, email, message } = req.body;
  message.push({ name, email, message });
  res.status(200).send("Message sent successfully");
});

app.listen(PORT, (error) => {
  if (error) throw error;
  console.log(`Server running on port ${PORT}`);
});
