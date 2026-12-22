import 'dotenv/config';
import express from 'express';
import cors from 'cors';
import helmet from 'helmet';
import rateLimit from 'express-rate-limit';
import { connectDB } from './config/db.js';
import authRoutes from './routes/auth.js';
import dsaRoutes from './routes/dsa.js';
import contactRoutes from './routes/contact.js';

const app=express();
app.use(helmet());
const configuredOrigins=(process.env.CLIENT_ORIGIN||'').split(',').map(origin=>origin.trim().replace(/\/$/,'')).filter(Boolean);
app.use(cors({origin(origin,callback){
  if(!origin || configuredOrigins.includes(origin) || /^http:\/\/localhost:\d+$/.test(origin) || /^http:\/\/127\.0\.0\.1:\d+$/.test(origin)) return callback(null,true);
  return callback(new Error('CORS origin not allowed'));
}}));
app.use(express.json({limit:'20kb'}));
app.get('/',(req,res)=>res.json({status:'ok',service:'portfolio-api',message:'API is running'}));
app.use('/api/auth',rateLimit({windowMs:15*60*1000,limit:20}),authRoutes);
app.use('/api/contact',rateLimit({windowMs:60*60*1000,limit:8}),contactRoutes);
app.use('/api/dsa',dsaRoutes);
app.get('/api/health',(req,res)=>res.json({status:'ok',service:'portfolio-api'}));
app.use((err,req,res,next)=>{
  console.error(err);
  if(err.name==='ValidationError') return res.status(400).json({message:'Invalid data',errors:err.errors});
  if(err.name==='CastError') return res.status(400).json({message:'Invalid ID'});
  res.status(500).json({message:'Server error'});
});
const port=process.env.PORT||5000;
app.listen(port,()=>console.log(`API listening on ${port}`));

async function connectWithRetry(){
  try {
    await connectDB();
  } catch(err) {
    console.error('Database connection failed:',err.message);
    setTimeout(connectWithRetry,5000);
  }
}
connectWithRetry();
