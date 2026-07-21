const jwt = require("jsonwebtoken");

module.exports.loginUser = async (req, res) => {
  try {
    const { email, password } = req.body;

    // 1. Basic validation block
    if (!email || !password) {
      return res.status(400).json({ error: "Email and password are required" });
    }

    // 2. Mock credential validation check (Placeholder database verification)
    if (email !== "admin@test.com" || password !== "password123") {
      return res
        .status(401)
        .json({ error: "Invalid email or account password" });
    }

    const token = jwt.sign(
      { id: "65c123456789abcdef123456", email: email, role: "admin" },
      process.env.JWT_SECRET || "fallback_local_secret_key",
      { expiresIn: "1h" },
    );

    // 3. Return the response structure
    res.status(200).json({
      message: "Login successful",
      // Switch between 'mockToken' or 'originalToken' here depending on your testing needs
      token: token,
    });
  } catch (error) {
    console.error("Login controller crash:", error);
    res.status(500).json({ error: "Internal Server Error" });
  }
};
