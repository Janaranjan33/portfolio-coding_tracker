import { ArrowUpRight, Github } from 'lucide-react';
import { motion } from 'framer-motion';
export default function ProjectCard({ project }) {
  return <motion.article layout whileHover={{y:-5}} className="glass flex h-full flex-col rounded-2xl p-6">
    <div className="mb-5 flex items-center justify-between"><span className="rounded-full bg-violet-500/10 px-3 py-1 text-xs font-semibold text-violet-300">{project.category}</span><span className="text-xs text-zinc-500">PROJECT</span></div>
    <h3 className="font-display text-xl font-bold">{project.title}</h3>
    <p className="muted mt-3 flex-1 text-sm leading-7">{project.description}</p>
    <div className="mt-5 flex flex-wrap gap-2">{project.tags.map(tag=><span key={tag} className="rounded-md bg-white/5 px-2 py-1 text-xs text-zinc-400">{tag}</span>)}</div>
    <div className="mt-6 flex gap-4 border-t border-white/10 pt-5 text-sm">{project.github && <a className="inline-flex items-center gap-2 text-zinc-300 hover:text-violet-300" href={project.github} target="_blank" rel="noreferrer"><Github size={16}/> Source</a>}{project.demo && <a className="inline-flex items-center gap-2 text-violet-300" href={project.demo} target="_blank" rel="noreferrer">Live demo <ArrowUpRight size={16}/></a>}</div>
  </motion.article>;
}
