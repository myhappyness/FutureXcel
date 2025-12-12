import bcrypt from "bcrypt";
import userModel from "../Model/userModel.js";
import jwt from "jsonwebtoken";

const registerUser = async (req, res) => {

    const { username, email, password } = req.body;

    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash(password, salt);

    try{
        const insert  = userModel.create({
            username : username,
            email : email,
            password : hashedPassword
        })

        res.status(200).json({ msg : "user registered sucessfully"});

        
    }catch(e){
        res.status(400).json({ msg : "failed to submit data"});
    }
}



const SEC_KEY = process.env.SEC_KEY || "shadowsecret"; // keep secret in .env

// ---------------- LOGIN USER ----------------
const loginUser = async (req, res) => {
  const { email, password } = req.body;

  if (!email || !password)
    return res.status(400).json({ msg: "Email and password are required" });

  try {
    // 1️⃣ Check if user exists
    const user = await userModel.findOne({ email });
    if (!user) return res.status(404).json({ msg: "User not found" });

    // 2️⃣ Compare password
    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) return res.status(401).json({ msg: "Invalid credentials" });

    // 3️⃣ Generate JWT token (expires in 1 hour)
    const token = jwt.sign(
      { id: user._id, email: user.email },
      SEC_KEY,
      { expiresIn: "1h" }
    );

    // Optional: save token in DB (as you already have token field)
    user.token = token;
    await user.save();

    res.status(200).json({
      msg: "Login successful",
      token,
      user: { id: user._id, username: user.username, email: user.email },
    });
  } catch (err) {
    res.status(500).json({ msg: "Server error" });
  }
};

export { registerUser,loginUser };