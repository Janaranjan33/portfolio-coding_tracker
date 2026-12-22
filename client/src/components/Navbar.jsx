import { useState } from 'react';
import { Link, NavLink } from 'react-router-dom';
import { Menu, Moon, Sun, X } from 'lucide-react';
const links = [['Home','/'],['About','/#about'],['Skills','/#skills'],['Projects','/#projects'],['DSA Tracker','/dsa'],['Contact','/#contact']];
export default function Navbar({ theme, toggleTheme }) {
  const [open,setOpen] = useState(false);
  return <header className="fixed inset-x-0 top-0 z-50 border-b border-white/10 bg-zinc-950/80 backdrop-blur-xl">
    <nav className="section-wrap flex h-16 items-center justify-between py-4">
      <Link to="/" className="font-display text-lg font-bold">JM<span className="text-violet-400"></span></Link>
      <div className="hidden items-center gap-7 md:flex">
        {links.map(([label,to]) => <NavLink key={label} to={to} className="text-sm text-zinc-400 transition hover:text-white">{label}</NavLink>)}
        <button onClick={toggleTheme} aria-label="Toggle theme" className="rounded-lg border border-white/10 p-2">{theme === 'dark' ? <Sun size={17}/> : <Moon size={17}/>}</button>
      </div>
      <div className="flex items-center gap-2 md:hidden">
        <button onClick={toggleTheme} aria-label="Toggle theme" className="rounded-lg border border-white/10 p-2">{theme === 'dark' ? <Sun size={17}/> : <Moon size={17}/>}</button>
        <button onClick={()=>setOpen(!open)} aria-label="Toggle navigation" className="p-2">{open?<X/>:<Menu/>}</button>
      </div>
    </nav>
    {open && <div className="section-wrap grid gap-1 pb-4 md:hidden">{links.map(([label,to])=><Link onClick={()=>setOpen(false)} key={label} to={to} className="rounded-lg px-3 py-2 text-sm text-zinc-300 hover:bg-white/5">{label}</Link>)}</div>}
  </header>;
}
