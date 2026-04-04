import mongoose from 'mongoose'

const todolistschema=new mongoose.Schema({
    title:{
        required:true,
        type:String,
    },
    description:{
        required:true,
        type:String,
    },
    deadline:{
        required:true,
        type:Date,
    }
},
{timestamps:true}
)

export const Todolist=mongoose.model("Todolist",todolistschema);