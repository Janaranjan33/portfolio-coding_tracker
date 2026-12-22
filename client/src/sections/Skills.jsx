import SectionHeading from '../components/SectionHeading';
import { skills } from '../data/portfolio';
const groups = ['Frontend','Backend','Database','Tools'];
export default function Skills() {
  return <section id="skills" className="section-wrap py-24">
    <SectionHeading eyebrow="My toolkit" title="Skills & technologies" description="Tools I use to design, build and ship web applications."/>
    <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">{groups.map(group=><div key={group} className="glass rounded-2xl p-5"><h3 className="mb-4 font-semibold text-violet-300">{group}</h3><div className="flex flex-wrap gap-2">{skills.filter(s=>s.group===group).map(s=><span key={s.name} className="rounded-lg border border-white/10 bg-white/5 px-3 py-2 text-sm text-zinc-300">{s.name}</span>)}</div></div>)}</div>
  </section>;
}
