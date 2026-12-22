import { Router } from 'express';
import Problem from '../models/Problem.js';
import { requireAdmin } from '../middleware/auth.js';
import mongoose from 'mongoose';
const router=Router();
const fallbackProblems=[
  { _id:'fallback-two-sum', title:'Two Sum', topic:'Arrays', difficulty:'Easy', platform:'LeetCode', url:'https://leetcode.com/problems/two-sum/', solvedAt:'2026-12-22T00:00:00.000Z' },
  { _id:'fallback-valid-parentheses', title:'Valid Parentheses', topic:'Stack', difficulty:'Easy', platform:'LeetCode', url:'https://leetcode.com/problems/valid-parentheses/', solvedAt:'2026-12-21T00:00:00.000Z' },
  { _id:'fallback-palindrome-number', title:'Palindrome Number', topic:'Math', difficulty:'Easy', platform:'LeetCode', url:'https://leetcode.com/problems/palindrome-number/', solvedAt:'2026-12-19T00:00:00.000Z' }
];
const formatResponse=problems=>{
  const stats={total:problems.length,easy:0,medium:0,hard:0};
  for(const p of problems) stats[p.difficulty.toLowerCase()]++;
  return {problems,stats};
};
const allowed=['title','topic','difficulty','platform','url','solvedAt'];
const clean=body=>Object.fromEntries(allowed.filter(k=>body[k]!==undefined).map(k=>[k,body[k]]));
router.get('/',async(req,res,next)=>{try{
  if(mongoose.connection.readyState!==1) return res.json({...formatResponse(fallbackProblems),databaseUnavailable:true});
  const problems=await Problem.find().sort({solvedAt:-1}).lean();
  res.json(formatResponse(problems));
}catch(e){next(e)}});
router.post('/',requireAdmin,async(req,res,next)=>{try{const p=await Problem.create(clean(req.body));res.status(201).json(p)}catch(e){next(e)}});
router.put('/:id',requireAdmin,async(req,res,next)=>{try{const p=await Problem.findByIdAndUpdate(req.params.id,clean(req.body),{new:true,runValidators:true});if(!p)return res.status(404).json({message:'Problem not found'});res.json(p)}catch(e){next(e)}});
router.delete('/:id',requireAdmin,async(req,res,next)=>{try{const p=await Problem.findByIdAndDelete(req.params.id);if(!p)return res.status(404).json({message:'Problem not found'});res.json({message:'Deleted'})}catch(e){next(e)}});
export default router;
