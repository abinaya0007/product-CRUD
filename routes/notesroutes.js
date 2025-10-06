import {Router} from "express";
import {getAllNotes} from "../controller/notescontroller"
const app = Router();
app.get("/",(reg,res)=> {
  return res.json({ message:"notes route"});

});
app.get("/",getAllNotes);

export default app;