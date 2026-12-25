import { useState, useRef } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, ChevronLeft, ChevronRight, ScanLine, Wrench, BatteryCharging } from 'lucide-react';
import { Booking } from './components';
import { heroSlides } from './content';

const icons = [ScanLine, Wrench, BatteryCharging];
export function HeroCarousel(){
 const [index,setIndex]=useState(0);
 const [failed,setFailed]=useState<string[]>([]);
 const start=useRef<{x:number;y:number}|null>(null);
 const slide=heroSlides[index];
 const Icon=icons[index];
 const move=(delta:number)=>setIndex(i=>(i+delta+heroSlides.length)%heroSlides.length);
 return <section className="hero-carousel" aria-label="Featured automotive services" aria-roledescription="carousel"
 onKeyDown={e=>{if(e.target instanceof HTMLButtonElement && (e.key==='ArrowLeft'||e.key==='ArrowRight')){e.preventDefault();move(e.key==='ArrowLeft'?-1:1)}}}
 onTouchStart={e=>{start.current={x:e.touches[0].clientX,y:e.touches[0].clientY}}}
 onTouchCancel={()=>{start.current=null}}
 onTouchEnd={e=>{if(!start.current)return;const dx=e.changedTouches[0].clientX-start.current.x;const dy=e.changedTouches[0].clientY-start.current.y;start.current=null;if(Math.abs(dx)>60&&Math.abs(dx)>Math.abs(dy)*1.5)move(dx<0?1:-1)}}>
 <div className="hero-backdrop" aria-hidden="true">{slide.image&&!failed.includes(slide.image)?<img key={slide.image} src={slide.image} srcSet={slide.srcSet||undefined} sizes="100vw" alt="" fetchPriority={index===0?'high':'auto'} decoding="async" onError={()=>setFailed(old=>[...old,slide.image])}/>:<div className="hero-demo-art"><Icon size={240} strokeWidth={.65}/><span>Demo visual · photography pending</span></div>}</div>
 <div className="container hero-carousel-inner">
 <div className="hero-slide-copy" key={index}>
 <p className="hero-kicker">{slide.eyebrow}</p>
 <h1>{slide.heading}<br/><span>{slide.highlight}</span></h1>
 <p className="hero-description">{slide.description}</p>
 <div className="d-flex flex-wrap gap-3"><Booking/><Link className="btn btn-outline-light" to={slide.link}>Explore services <ArrowRight size={18} aria-hidden="true"/></Link></div>
 </div>
 <div className="hero-controls" aria-label="Slide controls">
 <button type="button" onClick={()=>move(-1)} aria-label="Previous slide"><ChevronLeft aria-hidden="true"/></button>
 {heroSlides.map((s,i)=><button type="button" key={s.heading} className="hero-dot" aria-label={'Show slide '+(i+1)+': '+s.eyebrow} aria-current={i===index?'true':undefined} onClick={()=>setIndex(i)}><span/></button>)}
 <button type="button" onClick={()=>move(1)} aria-label="Next slide"><ChevronRight aria-hidden="true"/></button>
 <span className="hero-count" aria-hidden="true">{index+1} / {heroSlides.length}</span>
 <span className="visually-hidden" role="status" aria-atomic="true">Slide {index+1} of {heroSlides.length}: {slide.eyebrow}</span>
 </div></div></section>
}
