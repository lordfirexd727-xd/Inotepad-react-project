const express = require("express");
const router = express.Router();

const User = require("../models/User");
const { body, validationResult } = require("express-validator");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const Jwt_Secret = process.env.JWT_SECRET || "your_jwt_secret_key";
const fetchuser = require("../Middleware/fetchuser");

// route:1 @route   POST /api/auth
// @desc    Register a new user
// @access  Public
router.post(
  "/",
  [
    body("name")
      .trim()
      .isLength({ min: 3 })
      .withMessage("Name must be at least 3 characters"),

    body("email")
      .trim()
      .isEmail()
      .withMessage("Enter a valid email")
      .normalizeEmail(),

    body("password")
      .isLength({ min: 6 })
      .withMessage("Password must be at least 6 characters"),
  ],
  async (req, res) => {
    try {
      // 1. Check validation errors
      const errors = validationResult(req);

      if (!errors.isEmpty()) {
        return res.status(400).json({
          errors: errors.array(),
        });
      }

      const { name, email, password } = req.body;

      // 2. Check whether email already exists
      const existingUser = await User.findOne({ email });

      if (existingUser) {
        return res.status(409).json({
          error: "Email already registered",
        });
      }

      // 3. Hash the password before saving
      const hashedPassword = await bcrypt.hash(password, 10);

      // 4. Create and save user
      const user = new User({
        name,
        email,
        password: hashedPassword,
      });

      await user.save();

      // 5. Generate 30-day JWT token
      const authtoken = jwt.sign({ id: user.id }, Jwt_Secret, {
        expiresIn: "30d",
      });

      // 6. Return safe response (never return password)
      return res.status(201).json({
        success: true,
        message: "User registered successfully",
        authtoken,
        token: authtoken,
        user: {
          id: user.id,
          name: user.name,
          email: user.email,
          date: user.date,
        },
      });
    } catch (error) {
      if (error.code === 11000) {
        return res.status(409).json({
          error: "Email already registered",
        });
      }

      console.error("Signup error:", error.message);

      return res.status(500).json({
        error: "Internal server error",
      });
    }
  }
);

// route:2 @route   POST /api/auth/Login
// @desc    Authenticate user and get token
// @access  Public
router.post(
  "/Login",
  [
    body("email")
      .trim()
      .isEmail()
      .withMessage("Enter a valid email")
      .normalizeEmail(),

    body("password").notEmpty().withMessage("Password is required"),
  ],
  async (req, res) => {
    // 1. Check validation errors
    const errors = validationResult(req);

    if (!errors.isEmpty()) {
      return res.status(400).json({
        errors: errors.array(),
      });
    }

    const { email, password } = req.body;

    try {
      console.log("Login email:", email);

      // 2. Find user in database
      const user = await User.findOne({ email });
      console.log("User exists:", Boolean(user));

      if (!user) {
        return res.status(400).json({
          error: "Invalid credentials",
        });
      }

      // 3. Compare entered password with hashed password
      const passwordMatch = await bcrypt.compare(password, user.password);
      console.log("Password match:", passwordMatch);

      if (!passwordMatch) {
        return res.status(400).json({
          error: "Invalid credentials",
        });
      }

      // 4. Save login timestamp (keep latest 10 logins)
      user.loginHistory = Array.isArray(user.loginHistory) ? user.loginHistory : [];
      user.loginHistory.unshift({ loggedInAt: new Date() });
      user.loginHistory = user.loginHistory.slice(0, 10);
      await user.save();

      // 5. Generate 30-day JWT token
      const authtoken = jwt.sign({ id: user.id }, Jwt_Secret, {
        expiresIn: "30d",
      });

      // 6. Return success response
      return res.status(200).json({
        success: true,
        message: "Login successful",
        authtoken,
        token: authtoken,
        user: {
          id: user.id,
          name: user.name,
          email: user.email,
          loginHistory: user.loginHistory,
        },
      });
    } catch (error) {
      console.error("Login error:", error.message);

      return res.status(500).json({
        error: "Internal server error",
      });
    }
  }
);

// route:3 @route   POST /api/auth/Getuser
// @desc    Get logged-in user details
// @access  Private
router.post("/Getuser", fetchuser, async (req, res) => {
  try {
    const user = await User.findById(req.user.id).select("-password");

    if (!user) {
      return res.status(404).json({ error: "User not found" });
    }

    return res.json({ user });
  } catch (error) {
    console.error("Getuser error:", error.message);

    return res.status(500).json({
      error: "Internal server error",
    });
  }
});

module.exports = router;