import express from 'express';
import mongoose from 'mongoose';
import {catalog} from './catalog.js';
const app=express();
app.use(express.json({limit:'1mb'}));
const productSchema=new mongoose.Schema({name:{type:String,required:true,trim:true},category:{type:String,required:true,trim:true},description:{type:String,required:true},image:{type:String,default:''},gallery:[String],features:[String],specifications:{type:Map,of:String,default:{}},sourceUrl:{type:String,default:'https://www.aiswindows.com/solutions'},featured:{type:Boolean,default:false}},{timestamps:true});
const enquirySchema=new mongoose.Schema({name:{type:String,required:true,trim:true,maxlength:80},phone:{type:String,required:true,trim:true,maxlength:20},email:{type:String,trim:true,lowercase:true,maxlength:120},city:{type:String,trim:true,maxlength:80},interest:{type:String,required:true,maxlength:80},message:{type:String,trim:true,maxlength:1000}},{timestamps:true});
const Product=mongoose.models.Product||mongoose.model('Product',productSchema);
const Enquiry=mongoose.models.Enquiry||mongoose.model('Enquiry',enquirySchema);
let connection;
async function connectDB(){
 if(mongoose.connection.readyState===1)return;
 if(!process.env.MONGODB_URI)throw new Error('MONGODB_URI is not configured in Vercel environment variables.');
 if(!connection)connection=mongoose.connect(process.env.MONGODB_URI).catch(err=>{connection=null;throw err;});
 await connection;
}
function admin(req,res,next){
 if(!process.env.ADMIN_API_KEY)return res.status(503).json({message:'ADMIN_API_KEY is not configured.'});
 if(req.header('x-admin-key')!==process.env.ADMIN_API_KEY)return res.status(401).json({message:'Invalid admin key.'});
 next();
}
app.use((req,_res,next)=>{req.url=req.url.replace(/^\/api(?=\/|$)/,'')||'/';next();});
app.get('/projects',async(req,res)=>{try{const filter={};if(req.query.category)filter.category=req.query.category;let rows=await Product.find(filter).sort({featured:-1,createdAt:-1});if(!rows.length&&!req.query.category){rows=await Product.insertMany(catalog.map(([name,category,description,image])=>({name,category,description,image,sourceUrl:'https://www.aiswindows.com/solutions'})));}res.json(rows);}catch(e){res.status(500).json({message:e.message});}});
app.post('/projects',admin,async(req,res)=>{try{const row=await Product.create(req.body);res.status(201).json(row);}catch(e){res.status(400).json({message:e.message});}});
app.put('/projects/:id',admin,async(req,res)=>{try{const row=await Product.findByIdAndUpdate(req.params.id,req.body,{new:true,runValidators:true});if(!row)return res.status(404).json({message:'Product not found'});res.json(row);}catch(e){res.status(400).json({message:e.message});}});
app.delete('/projects/:id',admin,async(req,res)=>{try{const row=await Product.findByIdAndDelete(req.params.id);if(!row)return res.status(404).json({message:'Product not found'});res.json({message:'Product deleted'});}catch(e){res.status(400).json({message:e.message});}});
app.post('/enquiries',async(req,res)=>{try{const{name,phone,email,city,interest,message}=req.body;if(!name?.trim()||!phone?.trim()||!interest?.trim())return res.status(400).json({message:'Name, phone and interest are required.'});const row=await Enquiry.create({name,phone,email,city,interest,message});res.status(201).json({message:'Thank you. Your enquiry has been received.',id:row._id});}catch(e){res.status(400).json({message:e.message});}});
app.get('/enquiries',admin,async(_req,res)=>{try{res.json(await Enquiry.find().sort({createdAt:-1}).limit(250));}catch(e){res.status(500).json({message:e.message});}});
export default async function handler(req,res){
 try{await connectDB();return app(req,res);}
 catch(e){console.error('ZION API connection error:',e.message);return res.status(503).json({message:e.message||'Database connection unavailable.'});}
}
