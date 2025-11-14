require("dotenv").config();
const express = require("express");
const app = express();
const authRoute = require("./routes/authRoute");
const captianRouter = require("./routes/captianAuthRouter");
const userRouter = require("./routes/user");
const cookieParser = require("cookie-parser");
const cors = require("cors");
const mapRouter = require("./routes/mapRouter");
const rideRouter = require("./routes/rideRouter");
const CaptainDataRouter = require("./routes/capainRoute");
const { initializeSocket } = require("./socket");
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(cookieParser());

app.use(
  cors({
    origin: "http://localhost:5173",
    credentials: true,
    allowedHeaders: ["Content-Type", "Authorization"],
  })
);

const port = process.env.PORT || 3000;

app.use("/auth", authRoute);
app.use("/users", userRouter);
app.use("/captian", captianRouter);
app.use("/captianData", CaptainDataRouter);
app.use("/map", mapRouter);
app.use("/rides", rideRouter);

const server = app.listen(port, () =>
  console.log(`🚀 Server running at http://localhost:${port}`)
);

initializeSocket(server);
