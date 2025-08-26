const express = require("express");
const path = require("path");
const router = require("./routers/index");
const { PORT } = require("./config/env.config");

const app = express();

app.use(express.json());
app.use(express.static(path.join(__dirname, "public")));

// // Set EJS as the view engine
// app.set("view engine", "ejs");
// app.set("views", path.join(__dirname, "views"));

// Basic route
// app.get("/", (req, res) => {
//     res.render("index")
// });

// app.use("/api", router);

// app.use(errorHandler);

app.listen(PORT, () => {
  console.log("Server running at http://localhost:3000");
});
