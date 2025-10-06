import Notes from "../model/notesmodel.js";
export const getAllNotes = async (reg,res) => {
  try{
    const notes=await Notes.find({});
    return res.json(notes);
  }catch(error) {
  console.log(error);
  }
}