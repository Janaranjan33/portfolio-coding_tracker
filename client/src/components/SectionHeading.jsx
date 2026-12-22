export default function SectionHeading({ eyebrow, title, description }) {
  return <div className="mb-10 max-w-2xl">
    {eyebrow && <p className="mb-3 text-xs font-bold uppercase tracking-[.25em] text-violet-400">{eyebrow}</p>}
    <h2 className="section-title">{title}</h2>
    {description && <p className="muted mt-4 leading-7">{description}</p>}
  </div>;
}
