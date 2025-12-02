import express from "express";
import morgan from "morgan";

const app = express();

app.use(morgan("dev"));
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(express.static("public"));

app.set("view engine", "ejs");

app.use((req, res, next) => {
  console.log("Middleware function executed");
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
