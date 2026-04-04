import express from "express"
import { login, signUp } from "../Controllers/controller.user.js";



const UserRoute = express.Router();

// SignUp
UserRoute.post("/signup",signUp);

// Login
UserRoute.post("/login",login)


export default UserRoute;