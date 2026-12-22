import { useState } from 'react';
import { Mail, Send } from 'lucide-react';
import SectionHeading from '../components/SectionHeading';
import { profile } from '../data/portfolio';
import api from '../lib/api';
export default function Contact() {
  const [form,setForm]=useState({name:'',email:'',message:''}); const [status,setStatus]=useState('');
  const change=e=>setForm({...form,[e.target.name]:e.target.value});
  const submit=async e=>{e.preventDefault();setStatus('Sending...');try{await api.post('/api/contact',form);setStatus('Message sent. Thank you!');setForm({name:'',email:'',message:''})}catch{setStatus('Could not send right now. Please email me directly.')}};
  return <section id="contact" className="section-wrap py-24">
    <SectionHeading eyebrow="Get in touch" title="Let's build something together." description="Have an opportunity, project idea or question? Send me a message."/>
    <div className="grid gap-8 md:grid-cols-2"><div className="glass rounded-2xl p-7"><Mail className="text-violet-400"/><h3 className="mt-5 text-xl font-semibold">Email</h3><a className="mt-2 inline-block text-violet-300" href={`mailto:${profile.email}`}>{profile.email}</a><p className="muted mt-6 text-sm leading-7">I am happy to connect about junior and entry-level full-stack development opportunities.</p></div>
    <form onSubmit={submit} className="glass space-y-4 rounded-2xl p-7"><input className="field" name="name" value={form.name} onChange={change} placeholder="Your name" required maxLength="80"/><input className="field" name="email" type="email" value={form.email} onChange={change} placeholder="Your email" required maxLength="120"/><textarea className="field min-h-32" name="message" value={form.message} onChange={change} placeholder="Your message" required maxLength="3000"/><button className="btn-primary w-full" disabled={status==='Sending...'}>Send message <Send size={16}/></button>{status&&<p aria-live="polite" className="text-sm text-violet-300">{status}</p>}</form></div>
  </section>;
}
