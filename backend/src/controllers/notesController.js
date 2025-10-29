//a controller is just a JavaScript function (or group of functions) that contains the logic for handling requests and sending responses.
//Think of a controller as the “brain” that decides what happens when a route is hit.
import Note from "../Models/Note.js";

export async function getAllnotes(req,res){
    try{
        const notes = await Note.find()
         res.status(200).json(notes);

}catch(error){
    console.error("Error in the getAllnotes",error);// for debugging
    res.status(500).json({message:"Internal Server Error"})
}

}
export async function getNote(req,res){
    try{
        const note = await Note.findById(req.params.id)
        if(!note){return res(404).json({message:"note not found"})}
        res.json(note);

}catch(error){
    console.error("Error in the getNnotes",error);// for debugging
    res.status(500).json({message:"Internal Server Error"})
}

}

export async function createNote(req,res){
    try {
        const {title,content}= req.body;//this is called object destructing in js
        const newNote = new Note({title,content})
        await newNote.save();
        res.status(201).json({message:"Note created successfully"})
        
    } catch (error) {
           console.error("Error in the createNote",error);// for debugging
    res.status(500).json({message:"Internal Server Error"})
        
    }
   
}
export async function updateNote(req,res){
    try {
        const {title,content}= req.body;//this is called object destructing in js
        const updatedNote = await Note.findByIdAndUpdate(req.params.id,{title,content},{new:true});
        if(!updatedNote){ return res.status(404).json({message:"Note not found"})}
        res.status(200).json(updatedNote)
        
    } catch (error) {
           console.error("Error in the updateNote",error);// for debugging
    res.status(500).json({message:"Internal Server Error"})
        
    }
    
};
export async function deleteNote(req,res){
    try {
        const {title, content} = req.body;
        const deletedNote = await Note.findByIdAndDelete(req.params.id,{title,content},{new:true});
        if(!deletedNote){return res.status(404).json({message:"Note not found"})}
        res.status(200).json({message:"Note deleted"})
        
    } catch (error) {
          console.error("Error in the deletedNote",error);// for debugging
    res.status(500).json({message:"Internal Server Error"})
        
    }
}

