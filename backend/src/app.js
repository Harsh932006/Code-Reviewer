require("dotenv").config();
const express = require("express");
const aiRoutes = require("../src/routes/ai.routes");
const cors = require("cors");
const userModel = require("./models/user.model");
const cookieParser = require("cookie-parser");
const session = require("express-session");
const authRoutes = require("./routes/auth.routes");


const app = express();
app.use(cors({
    origin: "http://localhost:5173",
    credentials: true,
}));

app.use(express.json());
app.use(cookieParser());

app.use(session({
    secret: process.env.SESSION_SECRET,
    resave: false,
    saveUninitialized: true,
    cookie: {
        httpOnly: true,
        secure: false,
        maxAge: 7 * 24 * 60 * 60 * 1000,
    }
}));


app.use("/ai", aiRoutes);
app.use("/auth/user", authRoutes);

module.exports = app;