"use client";
import { useEffect, useRef, useState } from "react";
import * as THREE from "three";

export default function Orb({paused}: {paused:boolean}) {
  const host=useRef<HTMLDivElement>(null), canvas=useRef<HTMLCanvasElement>(null), pause=useRef(paused);
  const [ready,setReady]=useState(false);
  useEffect(()=>{pause.current=paused;},[paused]);
  useEffect(()=>{
    if(!canvas.current || !host.current) return;
    const elem=host.current;
    let renderer:THREE.WebGLRenderer;
    try { renderer=new THREE.WebGLRenderer({canvas:canvas.current,alpha:true,antialias:true,powerPreference:"low-power"}); }
    catch {return;}
    renderer.setClearColor(0,0);
    const scene=new THREE.Scene();
    const camera=new THREE.PerspectiveCamera(39,1,.1,60);
    camera.position.set(0,0,8.3);
    const group=new THREE.Group(); scene.add(group);
    let seed=1389; const rand=()=>{seed=(seed*16807)%2147483647;return (seed-1)/2147483646;};
    const n=3400, ringN=1450;
    const positions=new Float32Array((n+ringN)*3), colors=new Float32Array((n+ringN)*3), sizes=new Float32Array(n+ringN);
    const orange=new THREE.Color("#ff632c"), gold=new THREE.Color("#ffbc83"), pale=new THREE.Color("#fff2d0");
    for(let i=0;i<n+ringN;i++){
      let x:number,y:number,z:number,c:THREE.Color;
      if(i<n){
        const phi=Math.acos(2*rand()-1), theta=rand()*Math.PI*2;
        const r=1.63*(.72+.28*Math.pow(rand(),.25));
        x=r*Math.sin(phi)*Math.cos(theta);y=r*Math.cos(phi);z=r*Math.sin(phi)*Math.sin(theta);
        c=orange.clone().lerp(pale,Math.pow(rand(),2)*.92);
      }else{
        const t=rand()*Math.PI*2, r=2.02+rand()*.58;
        x=r*Math.cos(t);y=(rand()-.5)*.075;z=r*Math.sin(t);c=orange.clone().lerp(gold,rand()*.55);
      }
      const p=i*3;positions.set([x,y,z],p);colors.set([c.r,c.g,c.b],p);sizes[i]=.6+rand()*1.2;
    }
    const geo=new THREE.BufferGeometry(); geo.setAttribute("position",new THREE.BufferAttribute(positions,3));geo.setAttribute("color",new THREE.BufferAttribute(colors,3));geo.setAttribute("aSize",new THREE.BufferAttribute(sizes,1));
    const mat=new THREE.ShaderMaterial({transparent:true,depthWrite:false,blending:THREE.AdditiveBlending,uniforms:{uDpr:{value:1}},vertexShader:`
      attribute vec3 color; attribute float aSize; uniform float uDpr; varying vec3 vColor; varying float vDepth;
      void main(){vColor=color; vec4 mv=modelViewMatrix*vec4(position,1.); vDepth=clamp((9.8+mv.z)/3.6,.3,1.);gl_PointSize=clamp(20.*aSize*uDpr/-mv.z,1.,6.); gl_Position=projectionMatrix*mv;}
    `,fragmentShader:`
      varying vec3 vColor; varying float vDepth; void main(){float d=length(gl_PointCoord-.5);float a=1.-smoothstep(.08,.5,d);gl_FragColor=vec4(vColor,a*vDepth*.85);}
    `});
    const points=new THREE.Points(geo,mat); group.add(points);
    const wireGeo=new THREE.IcosahedronGeometry(1.57,2);
    const wireMat=new THREE.MeshBasicMaterial({color:0xff723d,wireframe:true,transparent:true,opacity:.055});
    group.add(new THREE.Mesh(wireGeo,wireMat));
    const ringGeo=new THREE.TorusGeometry(2.35,.006,5,160), ringMat=new THREE.MeshBasicMaterial({color:0xff8955,transparent:true,opacity:.48});
    const ring=new THREE.Mesh(ringGeo,ringMat);ring.rotation.x=Math.PI/2;group.add(ring);
    group.rotation.set(-.49,0,.30);
    let frame=0,visible=true,last=performance.now(),angle=0,tx=0,ty=0,sx=0,sy=0;
    const motion=matchMedia("(prefers-reduced-motion: reduce)");
    const resize=()=>{const w=elem.clientWidth,h=elem.clientHeight;if(!w||!h)return;renderer.setPixelRatio(Math.min(devicePixelRatio,1.5));mat.uniforms.uDpr.value=renderer.getPixelRatio();renderer.setSize(w,h,false);camera.aspect=w/h;camera.updateProjectionMatrix();renderer.render(scene,camera);};
    const ro=new ResizeObserver(resize);ro.observe(elem);
    const io=new IntersectionObserver(([entry])=>{visible=entry.isIntersecting; if(visible) renderer.render(scene,camera);});io.observe(elem);
    const pointer=(e:PointerEvent)=>{if(e.pointerType==="touch")return;tx=(e.clientX/innerWidth-.5)*2;ty=(e.clientY/innerHeight-.5)*2;};
    const leave=()=>{tx=0;ty=0;};
    window.addEventListener("pointermove",pointer);document.addEventListener("pointerleave",leave);
    const render=(t:number)=>{frame=requestAnimationFrame(render);const dt=Math.min((t-last)/1000,.033);last=t;if(!visible||document.hidden||pause.current||motion.matches)return;const a=1-Math.pow(.945,dt*60);sx+=(tx-sx)*a;sy+=(ty-sy)*a;angle+=dt*.13;group.rotation.set(-.49+sy*.14,angle+sx*.15,.30+sx*.12);camera.position.x=-sx*.23;camera.position.y=sy*.18;camera.lookAt(camera.position.x*.42,camera.position.y*.42,0);renderer.render(scene,camera);};
    resize();setReady(true);frame=requestAnimationFrame(render);
    return()=>{cancelAnimationFrame(frame);ro.disconnect();io.disconnect();window.removeEventListener("pointermove",pointer);document.removeEventListener("pointerleave",leave);geo.dispose();mat.dispose();wireGeo.dispose();wireMat.dispose();ringGeo.dispose();ringMat.dispose();renderer.dispose();};
  },[]);
  return <div className="orb-host" ref={host} data-renderer={ready?"webgl":"fallback"} aria-hidden="true"><div className="orb-glow"/><div className={"orb-fallback "+(ready?"hidden-fallback":"")}/><canvas ref={canvas} /></div>;
}
