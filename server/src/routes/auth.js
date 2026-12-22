import { Router } from 'express';
import jwt from 'jsonwebtoken';
import bcrypt from 'bcryptjs';
const router=Router();
router.post('/login',async(req,res)=>{
  const {email,password}=req.body||{};
  const validEmail=typeof email==='string' && email.trim().toLowerCase()===process.env.ADMIN_EMAIL?.trim().toLowerCase();
  const configured=process.env.ADMIN_PASSWORD||'';
  const validPassword=configured.startsWith('$2')?await bcrypt.compare(password||'',configured):password===configured;
  if(!validEmail||!validPassword) return res.status(401).json({message:'Invalid credentials'});
  const token=jwt.sign({role:'admin'},process.env.JWT_SECRET,{expiresIn:process.env.JWT_EXPIRES_IN||'1d'});
  res.json({token});
});
export default router;
