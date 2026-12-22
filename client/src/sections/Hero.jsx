import { motion } from 'framer-motion';
import { ArrowDown, ArrowUpRight, Github, Linkedin } from 'lucide-react';
import { profile } from '../data/portfolio';
export default function Hero() {
  return <section className="section-wrap flex min-h-[90vh] items-center pt-28">
    <div className="grid w-full items-center gap-12 md:grid-cols-[1.25fr_.75fr]">
      <motion.div initial={{opacity:0,y:24}} animate={{opacity:1,y:0}} transition={{duration:.7}}>
        <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-emerald-400/20 bg-emerald-400/5 px-3 py-2 text-xs text-emerald-300"><span className="h-2 w-2 rounded-full bg-emerald-400"/>{profile.availability}</div>
        <p className="mb-3 text-sm font-semibold tracking-wide text-violet-400">HELLO, I'M</p>
        <h1 className="font-display text-5xl font-bold leading-[1.08] tracking-tight sm:text-7xl">{profile.name}<span className="text-violet-400"></span></h1>
        <h2 className="mt-5 text-2xl font-semibold text-zinc-300 sm:text-3xl">{profile.role}</h2>
        <p className="muted mt-6 max-w-xl text-base leading-8">{profile.summary}</p>
        <div className="mt-8 flex flex-wrap gap-3">
          <a href="#projects" className="btn-primary">Explore projects <ArrowUpRight size={17}/></a>
          <a href="/resume.pdf" download className="btn-secondary">Download resume</a>
        </div>
        <div className="mt-8 flex gap-5 text-zinc-400">
          <a href={profile.github} target="_blank" rel="noreferrer" aria-label="GitHub"><Github/></a>
          <a href={profile.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn"><Linkedin/></a>
        </div>
      </motion.div>
      <motion.div initial={{opacity:0,scale:.92}} animate={{opacity:1,scale:1}} transition={{duration:.8,delay:.15}} className="relative mx-auto w-full max-w-sm">
        <div className="absolute -inset-5 rounded-[2rem] bg-violet-500/20 blur-3xl"/>
        <div className="glass relative rounded-[2rem] p-7 shadow-glow">
          <div className="mb-8 flex items-center justify-between"><span className="text-xs tracking-widest text-zinc-500">DEVELOPER PROFILE</span><span className="h-2 w-2 rounded-full bg-violet-400"/></div>
          <div className="mx-auto flex h-28 w-28 items-center justify-center rounded-3xl bg-gradient-to-br from-violet-500 to-indigo-500 font-display text-4xl font-bold text-white">JM</div>
          <h3 className="mt-6 text-center font-display text-2xl font-bold">{profile.name}</h3>
          <p className="mt-2 text-center text-sm text-zinc-400">{profile.role}</p>
          <div className="mt-7 grid grid-cols-2 gap-3">
            <div className="rounded-xl bg-white/5 p-4"><p className="text-xs text-zinc-500">Focus</p><p className="mt-1 text-sm font-semibold">Web apps</p></div>
            <div className="rounded-xl bg-white/5 p-4"><p className="text-xs text-zinc-500">Currently</p><p className="mt-1 text-sm font-semibold">Learning & building</p></div>
          </div>
          <a href="#about" className="mt-6 flex items-center justify-center gap-2 text-sm text-violet-300">Discover more <ArrowDown size={15}/></a>
        </div>
      </motion.div>
    </div>
  </section>;
}
