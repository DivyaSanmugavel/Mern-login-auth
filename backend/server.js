const express = require("express");
const mongoose = require("mongoose");
const session = require("express-session");
const cors = require("cors");
const bcrypt = require("bcryptjs");
const User = require("./userModel");

const app = express();

// -------------------- Middleware --------------------
app.use(cors({
  origin: "http://localhost:5173", // frontend origin
  credentials: true
}));
app.use(express.json());

// Session setup
app.use(session({
  secret: "learning-session-secret",
  resave: false,
  saveUninitialized: false,
  cookie: {
    httpOnly: true,
    maxAge: 1000 * 60 * 60 // 1 hour
  }
}));

// -------------------- Database --------------------
mongoose.connect("mongodb://127.0.0.1:27017/db")
  .then(() => console.log("DB Connected"))
  .catch(err => console.error(err));

// -------------------- Routes --------------------

// Register
// Register
app.post("/register", async (req, res) => {
  try {
    const { username, email, password } = req.body;

    if (!username || !email || !password)
      return res.status(400).send("Missing fields");

    const existing = await User.findOne({ email });
    if (existing)
      return res.status(400).send("User already exists");

    const hash = await bcrypt.hash(password, 10);

    await User.create({
      username,
      email,
      password: hash
    });

    // ❌ REMOVE auto-login
    // req.session.userId = user._id;

    res.json("Registered successfully. Please login.");
  } catch (err) {
    console.error("REGISTER ERROR:", err);
    res.status(500).send("Registration failed");
  }
});


// Login
app.post("/login", async (req, res) => {
  try {
    const { email, password } = req.body;

    if (!email || !password)
      return res.status(400).send("Missing fields");

    const user = await User.findOne({ email });
    if (!user) return res.status(400).send("User not found");

    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) return res.status(401).send("Incorrect password");

    // Store user in session
    req.session.userId = user._id;

    res.json("Login successful");
  } catch (err) {
    console.error("LOGIN ERROR:", err);
    res.status(500).send("Login failed");
  }
});

// Dashboard (protected)
const auth = require("./middleware/auth");

app.get("/dashboard", auth, async (req, res) => {
  const user = await User.findById(req.session.userId);
  if (!user) return res.status(401).send("User not found");

  res.send(`Welcome ${user.username}`);
});


// Logout
app.get("/logout", (req, res) => {
  req.session.destroy(() => res.json("Logged out"));
});

// -------------------- Start server --------------------
app.listen(5000, () => console.log("Server running on port 5000"));
