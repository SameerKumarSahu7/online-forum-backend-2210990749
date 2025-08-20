import User from "../models/User.js";

export const registerUser = async (req, res) => {
  try {
    const { email, username, password } = req.body;
    if (!email || !username || !password) {
      return res.status(400).send("Missing required fields");
    }

    const existingUser = await User.findOne({ email });
    if (existingUser) {
      return res.status(409).send("User already exists");
    }

    const user = new User({ email, username, password });
    await user.save();

    res.status(201).json({ email: user.email, username: user.username });
  } catch (error) {
    console.error(error);
    res.sendStatus(500);
  }
};

export const loginUser = async (req, res) => {
  try {
    const { identifier, password } = req.body;
    if (!identifier || !password) {
      return res.status(400).send("Missing identifier or password");
    }

    const user = await User.findOne({
      $or: [{ email: identifier }, { username: identifier }]
    });

    if (!user || user.password !== password) {
      return res.status(401).send("Invalid credentials");
    }

    res.json({ email: user.email, username: user.username });
  } catch (error) {
    console.error(error);
    res.sendStatus(500);
  }
};
