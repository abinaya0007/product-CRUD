import mongoose from "mongoose";
import {Schema} from "mongoose";
const noteSchema = new Schema({
  notesTitle:{
    type:String,
    require:true,
  },
  description:{
    type:String,
    require:true,
  },
  username:{
    type:String,
    require:true,
  },
  userDep:{
    type:String,
    require:true,
    enum:["CSE","AI&DS","IT","ECE"]

  },
  subject:{
    type:String,
    require:true,
  }


});
const Notes = model("Notes",noteSchema);
export default Notes;