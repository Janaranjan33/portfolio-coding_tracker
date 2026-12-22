import { useMemo, useState } from 'react';
import SectionHeading from '../components/SectionHeading';
import ProjectCard from '../components/ProjectCard';
import { projects } from '../data/portfolio';
export default function Projects() {
  const [filter,setFilter] = useState('All');
  const categories = ['All',...new Set(projects.map(p=>p.category))];
  const visible = useMemo(()=>filter==='All'?projects:projects.filter(p=>p.category===filter),[filter]);
  return <section id="projects" className="section-wrap py-24">
    <SectionHeading eyebrow="Selected work" title="Projects I've worked on" description="A selection of projects. Update the project data with your real descriptions, screenshots and deployed links."/>
    <div className="mb-7 flex flex-wrap gap-2">{categories.map(c=><button key={c} onClick={()=>setFilter(c)} className={`rounded-full px-4 py-2 text-sm transition ${filter===c?'bg-violet-500 text-white':'border border-white/10 text-zinc-400 hover:bg-white/5'}`}>{c}</button>)}</div>
    <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">{visible.map(p=><ProjectCard key={p.title} project={p}/>)}</div>
  </section>;
}
