"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { motion, useScroll, useSpring, useTransform, type MotionValue } from "framer-motion";

type HeroTrack = { id:string; title:string; artist:string; cover:string };
function lerp(a:number,b:number,t:number){return a+(b-a)*t;}

function MorphCard({track,index,total,progress,width,height,onSelect,active}:{track:HeroTrack;index:number;total:number;progress:MotionValue<number>;width:number;height:number;onSelect:(id:string)=>void;active:boolean}){
  const angle=(index/total)*Math.PI*2;
  const scatterX=Math.sin(index*12.9898)*width*.48;
  const scatterY=Math.cos(index*7.233)*height*.42;
  const circleR=Math.min(width,height)*.29;
  const circleX=Math.cos(angle)*circleR;
  const circleY=Math.sin(angle)*circleR;
  const spread=width<640?Math.PI*.82:Math.PI*.72;
  const arcAngle=-Math.PI/2-spread/2+(index/(total-1))*spread;
  const arcR=Math.min(width*.72,height*1.15);
  const arcX=Math.cos(arcAngle)*arcR;
  const arcY=Math.sin(arcAngle)*arcR+height*.72;
  const x=useTransform(progress,[0,.16,.43,.72,1],[scatterX,scatterX,circleX,arcX,arcX-(index/total)*width*.22]);
  const y=useTransform(progress,[0,.16,.43,.72,1],[scatterY,scatterY,circleY,arcY,arcY]);
  const rotate=useTransform(progress,[0,.16,.43,.72,1],[(index*37)%90-45,(index*37)%90-45,angle*180/Math.PI+90,arcAngle*180/Math.PI+90,arcAngle*180/Math.PI+90]);
  const scale=useTransform(progress,[0,.16,.43,.72,1],[.72,.72,1,1.25,1.15]);
  const opacity=useTransform(progress,[0,.08,.2,1],[0,.25,1,1]);
  return <motion.button onClick={()=>onSelect(track.id)} style={{x,y,rotate,scale,opacity,zIndex:active?40:index}} className="absolute left-1/2 top-1/2 h-[82px] w-[60px] -translate-x-1/2 -translate-y-1/2 cursor-pointer rounded-lg text-left outline-none sm:h-[104px] sm:w-[76px]">
    <motion.span whileHover={{rotateY:180,scale:1.12}} transition={{type:"spring",stiffness:220,damping:18}} className="block h-full w-full rounded-lg shadow-[0_12px_36px_rgba(0,0,0,.45)]" style={{transformStyle:"preserve-3d"}}>
      <span className="relative flex h-full w-full flex-col justify-between overflow-hidden rounded-lg border border-white/20 p-1.5" style={{background:track.cover,backfaceVisibility:"hidden"}}>
        <span className="font-mono text-[6px] tracking-widest text-white/75">S / {String(index+1).padStart(2,"0")}</span>
        <span className="relative z-10 text-[7px] font-extrabold uppercase leading-tight text-white drop-shadow sm:text-[8px]">{track.title}</span>
        <span className="absolute inset-0 bg-gradient-to-t from-black/65 via-transparent to-white/10"/>
      </span>
    </motion.span>
    {active&&<span className="pointer-events-none absolute -inset-1 rounded-xl border border-[#d7ff64]/70"/>}
  </motion.button>;
}

export default function ScrollMorphHero({tracks,onSelect,currentId}:{tracks:HeroTrack[];onSelect:(id:string)=>void;currentId:string}){
  const ref=useRef<HTMLDivElement>(null);
  const [size,setSize]=useState({width:1000,height:620});
  const {scrollYProgress}=useScroll({target:ref,offset:["start start","end end"]});
  const smooth=useSpring(scrollYProgress,{stiffness:55,damping:22,mass:.3});
  useEffect(()=>{const el=ref.current;if(!el)return;const obs=new ResizeObserver(entries=>{const r=entries[0]?.contentRect;if(r)setSize({width:r.width,height:r.height});});obs.observe(el);return()=>obs.disconnect();},[]);
  const items=useMemo(()=>tracks,[tracks]);
  const hint=useTransform(smooth,[0,.2,.44,.75,1],[1,1,.7,0,0]);
  const bottomOpacity=useTransform(smooth,[.5,.78,1],[0,1,1]);
  return <section ref={ref} className="relative h-[185vh] md:h-[200vh]">
    <div className="sticky top-0 flex h-screen min-h-[620px] flex-col items-center justify-center overflow-hidden">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_50%_45%,rgba(215,255,100,.075),transparent_48%)]"/>
      <div className="relative z-10 mb-3 text-center">
        <p className="font-mono text-[9px] uppercase tracking-[.35em] text-zinc-600">A visual mixtape</p>
        <motion.p style={{opacity:hint}} className="mt-3 font-mono text-[9px] uppercase tracking-[.25em] text-[#d7ff64]">Scroll to bring the songs together ↓</motion.p>
      </div>
      <div className="relative h-[min(72vh,650px)] w-full max-w-[1280px]">
        {items.map((track,i)=><MorphCard key={track.id} track={track} index={i} total={items.length} progress={smooth} width={size.width} height={size.height} onSelect={onSelect} active={currentId===track.id}/>)}
      </div>
      <motion.p style={{opacity:bottomOpacity}} className="absolute bottom-8 font-mono text-[9px] uppercase tracking-[.25em] text-zinc-600">Every song has a story · scroll to explore</motion.p>
    </div>
  </section>;
}
