import { Github, Linkedin, Mail } from 'lucide-react';
import { profile } from '../data/portfolio';
export default function Footer() {
  return <footer className="border-t border-white/10 py-8">
    <div className="section-wrap flex flex-col items-center justify-between gap-4 sm:flex-row">
      <p className="text-sm text-zinc-500">© {new Date().getFullYear()} {profile.name} Built with React.</p>
      <div className="flex gap-4">
        <a aria-label="GitHub" href={profile.github} target="_blank" rel="noreferrer"><Github size={18}/></a>
        <a aria-label="LinkedIn" href={profile.linkedin} target="_blank" rel="noreferrer"><Linkedin size={18}/></a>
        <a aria-label="Email" href={`mailto:${profile.email}`}><Mail size={18}/></a>
      </div>
    </div>
  </footer>;
}
