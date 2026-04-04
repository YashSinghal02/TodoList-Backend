import { Todolist } from "../Models/model.todolist.js"


// Get(Read)
const getAll=async(req,res)=>{
    try {
    const todolist=await Todolist.find();
    res.status(200).json({message:"Get All Data Successfully",todolist})
    } 
    catch (error) {
      res.status(500).json({message:"Internal Server Error"})  
    }
}

// Create(Post)

const postAll=async(req,res)=>{
    try {
        // Fronted data always come in request body in json form
        const {title,description,deadline}=req.body;
        if(!title || !description || !deadline){
            return res.status(400).json({message:"All filed is required"})
        }
        const createdata=await Todolist.create({title,description,deadline})
        res.status(200).json({message:"Created Task Successfully",data:createdata})
    } catch (error) {
        console.error("Error in postAll:", error);
        res.status(500).json({message:"Internal Server Error", error: error.message})
    }
}

// Update (Update)

const editAll=async(req,res)=>{
    try {
        const{dataid}=req.params;
        if(!dataid){
            return res.status(400).json({message:"data id is required"})
        }
        const {title,description,deadline}=req.body;
        const editdata=await Todolist.findByIdAndUpdate(dataid,{title,description,deadline})
        res.status(200).json({message:"Edit Task Successfully",data:editdata})
    } catch (error) {
        res.status(500).json({message:"Internal Sever Error"})
    }
}

// Delete (Delete)
const deleteAll=async(req,res)=>{
    try {
        const {dataid}=req.params;
        if(!dataid){
            return res.status(400).json({message:"Data id is required"})
        }
        await Todolist.findByIdAndDelete(dataid)
        res.status(200).json({message:"Deletd Task Successfully"})
    } catch (error) {
        res.status(500).json({message:"Internal Server Error",error: error.message})
    }
}


const gettaskById = async (req, res) => {
  try {
    const { id } = req.params;
    const task = await Todolist.findById(id);

    res.json({message: "Task fetched successfully",task});
  } catch (error) {
    console.log(error.message);
    res.json({message: "Error fetching Task", error: error.message });
  }
};

export{getAll,postAll,editAll,deleteAll,gettaskById}