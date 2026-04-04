import express from "express"
import { getAll,postAll,editAll,deleteAll,gettaskById } from "../Controllers/controller.todolist.js"

const Route=express.Router();

// Get(Read) the todlolist data
Route.get("/todolistget",getAll)

// Post(Create) the todlolist data
Route.post("/todolistpost",postAll)

// Edit(Update) the todlolist data

Route.put("/todolistedit/:dataid",editAll)

// Delete the todlolist data
Route.delete("/todolistdelete/:dataid",deleteAll)

// Get one task
Route.get("/todolistget/:id",gettaskById)

export default Route