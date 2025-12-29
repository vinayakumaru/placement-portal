const express = require("express");
const cors = require("cors");
const db = require("./db");

const app = express();
const PORT = 5000;

app.use(cors());
app.use(express.json());

app.get("/", (req, res) => {
  res.send("Backend running with SQLite");
});

// REGISTER
app.post("/register", (req, res) => {
  const { name, email, password, role } = reqgroup

  if (!name || !email || !password || !role) {
    return res.status(400).json({ message: "All fields required" });
  }

  // Student email validation
  if (role === "student" && !email.endsWith("@college.edu")) {
    return res.status(400).json({ message: "Use college email ID" });
  }

  // Company email validation
  if (role === "company" && email.endsWith("@college.edu")) {
    return res.status(400).json({ message: "Use official company email" });
  }

  const query =
    "INSERT INTO users (name, email, password, role) VALUES (?, ?, ?, ?)";

  db.run(query, [name, email, password, role], err => {
    if (err) {
      return res.status(400).json({ message: "User already exists" });
    }
    res.json({ message: "Registered successfully" });
  });
});


// LOGIN
app.post("/login", (req, res) => {
  const { email, password } = req.body;

  const query =
    "SELECT * FROM users WHERE email = ? AND password = ?";

  db.get(query, [email, password], (err, user) => {
    if (err) {
      return res.status(500).json({ message: "Server error" });
    }
    if (!user) {
      return res.status(400).json({ message: "Invalid credentials" });
    }
    res.json({ message: "Login successful" });
  });
});

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
