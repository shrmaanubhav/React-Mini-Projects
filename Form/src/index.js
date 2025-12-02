const express = require("express");
const app = express();
const cors = require("cors");
app.use(cors());

const morgan = require("morgan");

app.use(morgan("dev"));

app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(express.static("public"));

app.set("view engine", "ejs");

app.use((req, res, next) => {
  console.log("Middleware function executed");
  // send the message only in case of some error.
  return next();
});

app.post("/get-form-data", (req, res) => {
  console.log(req.body);
  res.send("Form data received");
});
app.get("/", (req, res) => {
  res.render("index", { title: "Home Page" });
});

app.listen(3000, () => {
  console.log("Server is running on port 3000");
});
