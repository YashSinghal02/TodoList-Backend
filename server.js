import express from 'express'
import dotenv from "dotenv";
dotenv.config();
import cors from 'cors'
import dbconnect from './Database/dbconnect.js';
import Route from './Routes/Route.js';
import UserRoute from './Routes/user.route.js';



// First App create
const app=express();
// Database Connect
dbconnect()
console.log("env port:", process.env.PORT);
// Middleware for security reason
// app.use(cors());
app.use(cors());
app.use(express.json());  // ✅ FIXED - removed {extended:true}
app.use(express.urlencoded({ extended: true }));
app.use("/api",Route)
app.use("/api/user",UserRoute)
// means all environment variables of your Node app
const PORT = process.env.PORT || 3001;

// To start the Server
// app.listen(4000,()=>{
//     console.log("Server running on  port 4000")
// })

// It start the server an then show messagle on terminal
app.listen(PORT, () => {
  console.log(`Server is running on PORT:${PORT}`);
});