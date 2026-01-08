const express = require("express");
const app = express();

app.get("/", function (req, res) {
  res.end("Home Page");
});

app.get("/contact-us", function (req, res) {
  res.end("Contact here");
});

app.post("/tweet", function (req, res) {
  res.status(201).end("Tweet Created success");
});

app.listen(8000, () => {
  console.log(`Server running on port 8000`);
});
