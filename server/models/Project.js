import mongoose from 'mongoose';
const schema=new mongoose.Schema({name:{type:String,required:true,trim:true},category:{type:String,required:true,trim:true},description:{type:String,required:true},image:{type:String,default:''},gallery:[String],features:[String],specifications:{type:Map,of:String,default:{}},sourceUrl:{type:String,default:'https://www.aiswindows.com/solutions'},featured:{type:Boolean,default:false}},{timestamps:true});
export default mongoose.model('Project',schema);
