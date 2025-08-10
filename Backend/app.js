require("dotenv").config();
const express = require("express");
const app = express();
const authRoute = require("./routes/authRoute");
const captianRouter = require("./routes/captianAuthRouter");
const userRouter = require("./routes/user");
const cookieParser = require("cookie-parser");

app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(cookieParser());

const port = process.env.PORT || 3000;

app.use("/auth", authRoute);
app.use("/users", userRouter);
app.use("/captian", captianRouter);

app.listen(port, () => {
  console.log(`Server Running on Port http://localhost:${port}`);
});
