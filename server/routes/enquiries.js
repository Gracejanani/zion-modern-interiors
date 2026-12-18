import {Router} from 'express';
import Enquiry from '../models/Enquiry.js';
const router=Router();
router.post('/',async(req,res,next)=>{try{const{name,phone,email,city,interest,message}=req.body;if(!name?.trim()||!phone?.trim()||!interest?.trim())return res.status(400).json({message:'Name, phone and interest are required.'});const row=await Enquiry.create({name,phone,email,city,interest,message});res.status(201).json({message:'Thank you. Your enquiry has been received.',id:row._id});}catch(e){next(e);}});
router.get('/',async(req,res,next)=>{try{if(!process.env.ADMIN_API_KEY||req.header('x-admin-key')!==process.env.ADMIN_API_KEY)return res.status(401).json({message:'Unauthorized'});res.json(await Enquiry.find().sort({createdAt:-1}).limit(200));}catch(e){next(e);}});
export default router;
