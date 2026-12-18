import mongoose from 'mongoose';
const schema=new mongoose.Schema({name:{type:String,required:true,trim:true,maxlength:80},phone:{type:String,required:true,trim:true,maxlength:20},email:{type:String,trim:true,lowercase:true,maxlength:120},city:{type:String,trim:true,maxlength:80},interest:{type:String,required:true,maxlength:80},message:{type:String,trim:true,maxlength:1000},tracking:{type:mongoose.Schema.Types.Mixed,default:{}}},{timestamps:true});
export default mongoose.model('Enquiry',schema);
