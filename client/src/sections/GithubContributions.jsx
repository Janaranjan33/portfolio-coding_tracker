import { useEffect, useMemo, useState } from 'react';
import { profile } from '../data/portfolio';

const endpoint = `https://github-contributions-api.jogruber.de/v4/${profile.githubUsername}?y=last`;

export default function GithubContributions() {
  const [days,setDays]=useState([]);
  const [total,setTotal]=useState(0);
  const [error,setError]=useState('');
  useEffect(()=>{
    let alive=true;
    fetch(endpoint).then(r=>{if(!r.ok)throw new Error('Contribution data unavailable');return r.json()})
      .then(data=>{
        if(!alive)return;
        const contributions=data.contributions||[];
        setDays(contributions);
        setTotal(contributions.reduce((sum,d)=>sum+(d.count||0),0));
      }).catch(()=>alive&&setError('The contribution calendar could not be loaded right now.'));
    return()=>{alive=false};
  },[]);
  const weeks=useMemo(()=>{
    if(!days.length)return [];
    const result=[]; let week=[];
    const firstDay=new Date(`${days[0].date}T00:00:00`).getDay();
    for(let i=0;i<firstDay;i++)week.push(null);
    days.forEach(day=>{week.push(day);if(week.length===7){result.push(week);week=[];}});
    if(week.length)result.push(week);
    return result;
  },[days]);
  const level=count=>count===0?'bg-white/5':count<3?'bg-violet-900':count<6?'bg-violet-700':count<10?'bg-violet-500':'bg-violet-300';
  return <div className="glass rounded-2xl p-6">
    <div className="flex flex-wrap items-center justify-between gap-3">
      <div><h3 className="font-semibold">Contribution calendar</h3><p className="muted mt-1 text-xs">Public GitHub contributions over the last year</p></div>
      <p className="text-sm font-semibold text-violet-300">{total} contributions</p>
    </div>
    {error?<p className="muted mt-6 text-sm">{error}</p>:!days.length?<p className="muted mt-6 text-sm">Loading contribution calendar…</p>:
      <div className="mt-6 overflow-x-auto pb-2">
        <div className="flex min-w-max gap-1">
          {weeks.map((week,i)=><div key={i} className="flex flex-col gap-1">{week.map((day,j)=><span key={day?.date||`empty-${i}-${j}`} title={day?`${day.date}: ${day.count} contributions`:''} className={`h-3 w-3 rounded-[3px] ${day?level(day.count):'bg-transparent'}`}/>)}</div>)}
        </div>
        <div className="mt-3 flex items-center justify-end gap-2 text-[10px] text-zinc-500"><span>Less</span>{['bg-white/5','bg-violet-900','bg-violet-700','bg-violet-500','bg-violet-300'].map(c=><span key={c} className={`h-3 w-3 rounded-[3px] ${c}`}/>)}<span>More</span></div>
      </div>}
  </div>;
}
