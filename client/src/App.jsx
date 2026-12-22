import { useTheme } from './hooks/useTheme';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Hero from './sections/Hero';
import About from './sections/About';
import Skills from './sections/Skills';
import Projects from './sections/Projects';
import GithubActivity from './sections/GithubActivity';
import Contact from './sections/Contact';
import DsaDashboard from './features/dsa/DsaDashboard';
import AdminDsa from './features/dsa/AdminDsa';
import { Routes, Route, useLocation } from 'react-router-dom';
import { useEffect } from 'react';
function Home(){return <><Hero/><About/><Skills/><Projects/><GithubActivity/><Contact/></>}
function ScrollToHash(){
  const { pathname, hash } = useLocation();
  useEffect(()=>{
    if(pathname !== '/' || !hash) return;
    const element=document.getElementById(hash.slice(1));
    if(element) requestAnimationFrame(()=>element.scrollIntoView({behavior:'smooth',block:'start'}));
  },[pathname,hash]);
  return null;
}
export default function App(){
  const {theme,toggleTheme}=useTheme();
  return <><Navbar theme={theme} toggleTheme={toggleTheme}/><ScrollToHash/><Routes><Route path="/" element={<Home/>}/><Route path="/dsa" element={<DsaDashboard/>}/><Route path="/admin" element={<AdminDsa/>}/><Route path="*" element={<Home/>}/></Routes><Footer/></>;
}
