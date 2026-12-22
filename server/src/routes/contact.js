import { Router } from 'express';
import ContactMessage from '../models/ContactMessage.js';
const router=Router();
router.post('/',async(req,res,next)=>{try{
  const {name,email,message}=req.body||{};
  if(!name?.trim()||!email?.trim()||!message?.trim()) return res.status(400).json({message:'All fields are required'});
  await ContactMessage.create({name,email,message});
  res.status(201).json({message:'Message received'});
}catch(e){next(e)}});
export default router;
