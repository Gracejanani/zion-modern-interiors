import {Router} from 'express';
import Project from '../models/Project.js';
const router=Router();
const starter=[
{name:'Contemporary Modular Kitchen',category:'Modular Kitchens',description:'A refined, functional kitchen with considered storage and premium finishes.',image:'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1000&q=85',featured:true},
{name:'Modern Living Room',category:'Living Room Interiors',description:'Warm textures, balanced lighting and a welcoming layout for everyday living.',image:'https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=1000&q=85',featured:true},
{name:'Elegant Bedroom Design',category:'Bedroom Interiors',description:'A restful bedroom with thoughtful storage and a timeless material palette.',image:'https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?auto=format&fit=crop&w=1000&q=85',featured:true}
];
router.get('/',async(_req,res,next)=>{try{let rows=await Project.find().sort({featured:-1,createdAt:-1});if(!rows.length)rows=await Project.insertMany(starter);res.json(rows);}catch(e){next(e);}});
export default router;
