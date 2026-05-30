const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const User = require("../models/User");

const ensureEnvAdmin = async (email, password) => {
  if (!process.env.ADMIN_EMAIL || !process.env.ADMIN_PASSWORD) return null;
  if (email !== process.env.ADMIN_EMAIL || password !== process.env.ADMIN_PASSWORD) return null;

  const existingUser = await User.findOne({ email });
  if (existingUser) {
    const passwordMatches = await bcrypt.compare(password, existingUser.password);

    if (!passwordMatches) {
      existingUser.password = await bcrypt.hash(password, 10);
      existingUser.role = "admin";
      await existingUser.save();
    }

    return existingUser;
  }

  const hashedPassword = await bcrypt.hash(password, 10);
  return User.create({ email, password: hashedPassword, role: "admin" });
};

const login = async (req, res) => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return res.status(400).json({ message: "Email and password are required" });
    }

    let user = await ensureEnvAdmin(email, password);
    if (!user) user = await User.findOne({ email });

    if (!user) {
      return res.status(401).json({ message: "Invalid email or password" });
    }

    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) {
      return res.status(401).json({ message: "Invalid email or password" });
    }

    const token = jwt.sign(
      { id: user._id, email: user.email, role: user.role },
      process.env.JWT_SECRET,
      { expiresIn: "7d" }
    );

    return res.json({
      message: "Login successful",
      token,
      user: { id: user._id, email: user.email, role: user.role },
    });
  } catch (error) {
    return res.status(500).json({ message: "Unable to login", error: error.message });
  }
};

module.exports = { login };
