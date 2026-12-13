"use client";
import {useEffect,useRef} from "react";
export default function Particles({paused}:{paused:boolean}){
 const ref=useRef<HTMLCanvasElement>(null),flag=useRef(paused);
 useEffect(()=>{flag.current=paused},[paused]);
 useEffect(()=>{const canvas=ref.current,ctx=canvas?.getContext("2d");if(!canvas||!ctx)return;let w=0,h=0,raf=0,last=0,px=-500,py=-500; const reduce=matchMedia("(prefers-reduced-motion: reduce)");
 const points=Array.from({length:75},()=>({x:Math.random(),y:Math.random(),vx:(Math.random()-.5)*.00015,vy:-.0001-Math.random()*.0001,r:Math.random()*1.2+.35,a:.15+Math.random()*.5}));
 const resize=()=>{w=canvas.clientWidth;h=canvas.clientHeight;const d=Math.min(devicePixelRatio,1.5);canvas.width=w*d;canvas.height=h*d;ctx.setTransform(d,0,0,d,0,0)};
 resize();window.addEventListener("resize",resize);
 const move=(e:PointerEvent)=>{px=e.clientX;py=e.clientY};window.addEventListener("pointermove",move);
 const draw=(t:number)=>{raf=requestAnimationFrame(draw);if(document.hidden||flag.current||reduce.matches||t-last<32)return;last=t;ctx.clearRect(0,0,w,h);for(const p of points){let x=p.x*w,y=p.y*h;const dx=x-px,dy=y-py,d=Math.hypot(dx,dy);if(d<95&&d>1){p.x+=dx/d*.0015;p.y+=dy/d*.0015;}p.x=(p.x+p.vx+1)%1;p.y=(p.y+p.vy+1)%1;x=p.x*w;y=p.y*h;ctx.beginPath();ctx.arc(x,y,p.r,0,Math.PI*2);ctx.fillStyle="rgba(255,112,55,"+p.a+")";ctx.fill();}};
 raf=requestAnimationFrame(draw);return()=>{cancelAnimationFrame(raf);window.removeEventListener("resize",resize);window.removeEventListener("pointermove",move);};
 },[]);return <canvas className="particles" ref={ref} aria-hidden="true"/>;
}
