import { Router } from 'express';
import Problem from '../models/Problem.js';
import { requireAdmin } from '../middleware/auth.js';
const router=Router();
const allowed=['title','topic','difficulty','platform','url','solvedAt'];
const clean=body=>Object.fromEntries(allowed.filter(k=>body[k]!==undefined).map(k=>[k,body[k]]));
router.get('/',async(req,res,next)=>{try{
  const problems=await Problem.find().sort({solvedAt:-1}).lean();
  const stats={total:problems.length,easy:0,medium:0,hard:0};
  for(const p of problems) stats[p.difficulty.toLowerCase()]++;
  res.json({problems,stats});
}catch(e){next(e)}});
router.post('/',requireAdmin,async(req,res,next)=>{try{const p=await Problem.create(clean(req.body));res.status(201).json(p)}catch(e){next(e)}});
router.put('/:id',requireAdmin,async(req,res,next)=>{try{const p=await Problem.findByIdAndUpdate(req.params.id,clean(req.body),{new:true,runValidators:true});if(!p)return res.status(404).json({message:'Problem not found'});res.json(p)}catch(e){next(e)}});
router.delete('/:id',requireAdmin,async(req,res,next)=>{try{const p=await Problem.findByIdAndDelete(req.params.id);if(!p)return res.status(404).json({message:'Problem not found'});res.json({message:'Deleted'})}catch(e){next(e)}});
export default router;
