import SectionHeading from '../components/SectionHeading';
import { profile } from '../data/portfolio';
export default function About() {
  return <section id="about" className="section-wrap py-24">
    <SectionHeading eyebrow="A little about me" title="Building useful things, one line at a time."/>
    <div className="grid gap-8 md:grid-cols-[1.2fr_.8fr]">
      <p className="muted leading-8">{profile.summary} I am interested in creating accessible interfaces, dependable APIs and complete products that solve real problems. I value clean code, thoughtful user experiences and steady learning.</p>
      <div className="glass rounded-2xl p-6"><p className="text-sm text-zinc-500">What I enjoy</p><ul className="mt-4 space-y-3 text-sm"><li>✦ Building full-stack web applications</li><li>✦ Designing responsive user interfaces</li><li>✦ Solving data-structure problems</li><li>✦ Learning tools and technologies</li></ul></div>
    </div>
  </section>;
}
