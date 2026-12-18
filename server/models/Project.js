import mongoose from 'mongoose';
const schema=new mongoose.Schema({name:{type:String,required:true,trim:true},category:{type:String,enum:['Modular Kitchens','Living Room Interiors','Bedroom Interiors','Wardrobes & Storage','Complete Home Interiors'],required:true},description:{type:String,required:true},image:{type:String,default:''},featured:{type:Boolean,default:false}},{timestamps:true});
export default mongoose.model('Project',schema);
