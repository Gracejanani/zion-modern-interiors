import 'dotenv/config';
import express from 'express';
import mongoose from 'mongoose';
import cors from 'cors';
import helmet from 'helmet';
import morgan from 'morgan';
import rateLimit from 'express-rate-limit';
import projectRoutes from './routes/projects.js';
import enquiryRoutes from './routes/enquiries.js';

const app=express();
app.use(helmet());
app.use(cors({origin:process.env.CLIENT_ORIGIN?.split(',')||true}));
app.use(express.json({limit:'1mb'}));
app.use(morgan('dev'));
app.use('/api/',rateLimit({windowMs:15*60*1000,limit:120}));

app.get('/api/health',(_req,res)=>res.json({
  status:'ok',
  service:'Zion Modern Interiors API',
  database:mongoose.connection.readyState===1?'connected':'not_connected'
}));

let connectionPromise;
async function connectDatabase(){
  if(mongoose.connection.readyState===1)return;
  if(!process.env.MONGODB_URI)throw new Error('MONGODB_URI is not configured');
  if(!connectionPromise){
    connectionPromise=mongoose.connect(process.env.MONGODB_URI,{serverSelectionTimeoutMS:8000})
      .catch(error=>{connectionPromise=null;throw error;});
  }
  await connectionPromise;
}
app.use('/api',async(_req,res,next)=>{
  try{await connectDatabase();next();}
  catch(error){console.error('Database connection error:',error.message);res.status(503).json({message:'Database is not configured or currently unavailable.'});}
});
app.use('/api/projects',projectRoutes);
app.use('/api/enquiries',enquiryRoutes);
app.use((err,_req,res,_next)=>{
  console.error(err);
  res.status(err.status||500).json({message:err.message||'Server error'});
});

export default app;

if(process.env.VERCEL!=='1'){
  const port=process.env.PORT||5000;
  connectDatabase()
    .then(()=>app.listen(port,()=>console.log('Zion API listening on '+port)))
    .catch(error=>{console.error('MongoDB connection failed:',error.message);process.exit(1);});
}
