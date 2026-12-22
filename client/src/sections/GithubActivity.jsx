import { useEffect, useState } from 'react';
import { Github, GitFork, Star } from 'lucide-react';
import { profile } from '../data/portfolio';
import GithubContributions from './GithubContributions';
const API='https://api.github.com';
export default function GithubActivity() {
  const [repos,setRepos]=useState([]); const [user,setUser]=useState(null); const [error,setError]=useState('');
  useEffect(()=>{let active=true;(async()=>{try{
    const [u,r]=await Promise.all([fetch(`${API}/users/${profile.githubUsername}`),fetch(`${API}/users/${profile.githubUsername}/repos?sort=updated&per_page=6`)]);
    if(!u.ok||!r.ok) throw new Error('GitHub public API is temporarily unavailable.');
    const userData=await u.json(), repoData=await r.json(); if(active){setUser(userData);setRepos(repoData);}
  }catch(e){if(active)setError(e.message)}})();return()=>{active=false}},[]);
  return <section className="section-wrap py-24">
    <div className="mb-10 flex flex-wrap items-end justify-between gap-4"><div><p className="mb-3 text-xs font-bold uppercase tracking-[.25em] text-violet-400">Open source</p><h2 className="section-title">GitHub activity</h2><p className="muted mt-3">Public profile and recently updated repositories.</p></div><a href={profile.github} target="_blank" rel="noreferrer" className="btn-secondary"><Github size={17}/> Visit GitHub</a></div>
    {user && <div className="mb-6 grid gap-4 sm:grid-cols-3"><div className="glass rounded-xl p-5"><p className="muted text-xs">Public repositories</p><p className="mt-2 text-3xl font-bold">{user.public_repos}</p></div><div className="glass rounded-xl p-5"><p className="muted text-xs">Followers</p><p className="mt-2 text-3xl font-bold">{user.followers}</p></div><div className="glass rounded-xl p-5"><p className="muted text-xs">Following</p><p className="mt-2 text-3xl font-bold">{user.following}</p></div></div>}
    {error && <p className="muted text-sm">{error}</p>}
    <div className="mb-6"><GithubContributions/></div>
    <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">{repos.map(repo=><a key={repo.id} href={repo.html_url} target="_blank" rel="noreferrer" className="glass rounded-xl p-5 transition hover:border-violet-400/40"><h3 className="font-semibold">{repo.name}</h3><p className="muted mt-2 line-clamp-2 min-h-10 text-sm">{repo.description||'No description provided.'}</p><div className="mt-4 flex gap-4 text-xs text-zinc-500"><span>{repo.language||'Repository'}</span><span className="flex items-center gap-1"><Star size={13}/>{repo.stargazers_count}</span><span className="flex items-center gap-1"><GitFork size={13}/>{repo.forks_count}</span></div></a>)}</div>
  </section>;
}
