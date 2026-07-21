require("dotenv").config();
const express = require("express");
const requestLogger = require("./middleware/logMiddleware");
const apiRouter = require("./router/apiRouter");
const cookieParser = require("cookie-parser");
const mongooseConnection = require("./config/mongooseConnection");

const app = express();

mongooseConnection();
app.use(express.json());
app.use(express.urlencoded({ limit: "10mb", extended: true }));
app.use(cookieParser());

app.use(requestLogger);

app.use("/api", apiRouter);

app.listen(5000, () => {
  console.log("Server is running on http://localhost:5000");
});
