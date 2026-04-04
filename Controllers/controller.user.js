import { User } from "../Models/model.user.js";

// Post 
const signUp= async (req, res) => {
  try {
    const { name, email, phone, password } = req.body;
    console.log(req.body)
    
    if (!name || !email || !phone || !password) {
      return res.status(400).json({ message: "All Fileds Are Required" });
    }
  const user = await User.findOne({ email });
    if (user) {
      return res.status(400).json({ message: "Email already exists" });
    }

    const createUser = await User.create({ name, email, phone, password });
    res.json({ message: "SignUp successfully", createUser });
  } catch (error) {
    console.log(error);
    res.status(500).json({ message: "Internal Sever Error" });
  }
}




// POST - Login
const login = async (req, res) => {
  try {
    const { email, password } = req.body;
    console.log(req.body);

    if (!email || !password) {
      return res.status(400).json({ message: "All Fields Are Required" });
    }

    const user = await User.findOne({ email });

    if (!user) {
      return res.status(401).json({ message: "Cannot find email, try signing up" });
    }

    if (password !== user.password) {
      return res.status(401).json({ message: "Incorrect Password" });
    }

    res.status(201).json({ message: "Login Successful" });

  } catch (error) {
    console.log(error);
    res.status(500).json({ message: "Internal Server Error" });
  }
};



export {signUp,login} 