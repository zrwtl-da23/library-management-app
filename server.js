const express = require("express");
const path = require("path");
const router = require("./routers");
const { db } = require("./models");
const { PORT, SESSION_SECRET } = require("./config/env.config");
const { errorHandler } = require("./middleware/error.middleware");
const session = require("express-session");
const passport = require("passport");
const { initPassport } = require("./utils/passport.utils");

//const cookieParser = require("cookie-parser");
// const { authMiddleware } = require("./middleware/auth.middleware");

initPassport(passport);
const app = express();
//app.use(cookieParser());

app.use(express.json());
app.use(
  session({ secret: SESSION_SECRET, resave: false, saveUninitialized: false })
);
app.use(passport.initialize());
app.use(passport.session());

// app.use(authMiddleware);

app.use("/api", router);

app.use(errorHandler);

app.listen(PORT, () => {
  console.log("Server running at on port", PORT);
  db.sync( {});
});
