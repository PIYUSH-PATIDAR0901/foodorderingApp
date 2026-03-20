const User = require("../models/userSchema");
const bcrypt = require("bcryptjs");
const generateToken = require("../utils/generateToken");

const register = async (req, res) => {
  const { name, email, password, role } = req.body;
  try {
    if (!name || name?.length < 3) {
      res.status(400).json({ message: "Name Field is required" });
    }

    const hashPassword = await bcrypt.hash(password, 10);

    const user = await User.create({
      name,
      email,
      password: hashPassword,
      role,
    });

    res.json(user).select("-password");
  } catch (error) {
    res.json(error);
  }
};

const login = async (req, res) => {
  const { email, password } = req.body;
  try {
    const user = await User.findOne({ email });

    const isPasswrodCorrect = await bcrypt.compare(password, user.password);
    if (user) {
      if (isPasswrodCorrect) {
        res.json({
          token: generateToken(user._id),
          name: user?.name,
          email: user?.email,
        });
      }
    } else {
      res.status(401).json({ message: "Invalid Credentials" });
    }
  } catch (error) {
    res.json(error);
  }
};

module.exports = {
  register,
  login,
};
