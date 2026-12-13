"use client";
import {useEffect,useRef,useState} from "react";
import {ArrowDown,ArrowDownRight,ArrowUpRight,Command,Code2,Cpu,Terminal as TerminalIcon,Settings2,Box,Pause,Play,BookOpen,Printer,Menu,X,ChevronRight,Activity,ScanLine,Orbit,Github,Mail} from "lucide-react";
import gsap from "gsap";
import {ScrollTrigger} from "gsap/ScrollTrigger";
import Lenis from "lenis";
import {motion} from "motion/react";
import Orb from "../components/Orb";
import Particles from "../components/Particles";
import Terminal from "../components/Terminal";
import {profile,skills,projects} from "../data/profile";

const links=[["home","首页"],["about","关于"],["skills","技能"],["projects","项目"],["terminal","终端"],["contact","联系"]];
const Icons=[Settings2,Code2,Cpu,Box];
function Magnetic({children,href,onClick,secondary=false}:{children:React.ReactNode;href?:string;onClick?:()=>void;secondary?:boolean}){
 const node=useRef<HTMLElement|null>(null);
 const move=(e:React.PointerEvent)=>{if(e.pointerType==="touch"||matchMedia("(prefers-reduced-motion: reduce)").matches)return;const el=node.current;if(!el)return;const r=el.getBoundingClientRect();el.style.transform=`translate(${(e.clientX-r.left-r.width/2)*.15}px,${(e.clientY-r.top-r.height/2)*.22}px)`;};
 const leave=()=>{if(node.current)node.current.style.transform="";};
 const props={className:"magnetic "+(secondary?"secondary":"primary"),onPointerMove:move,onPointerLeave:leave,onBlur:leave};
 return href?<a ref={el=>{node.current=el}} href={href} {...props}>{children}</a>:<button ref={el=>{node.current=el}} onClick={onClick} {...props}>{children}</button>;
}
function SectionTitle({n,english,title,detail}:{n:string;english:string;title:string;detail?:string}){
 return <div className="section-title reveal"><span className="section-index">{n} / {english}</span><h2>{title}<span>.</span></h2>{detail&&<p>{detail}</p>}</div>;
}
export default function Page(){
 const [paused,setPaused]=useState(false),[reading,setReading]=useState(false),[active,setActive]=useState("home"),[progress,setProgress]=useState(0),[selected,setSelected]=useState(0),[signal,setSignal]=useState(0),[menu,setMenu]=useState(false),[expanded,setExpanded]=useState<string|null>(null);
 const view=useRef<HTMLDivElement>(null),lenisRef=useRef<Lenis|null>(null);
 const toTerminal=()=>{document.getElementById("terminal")?.scrollIntoView({behavior:paused||reading||matchMedia("(prefers-reduced-motion: reduce)").matches?"instant":"smooth"});setSignal(s=>s+1);};
 useEffect(()=>{
  const reduced=matchMedia("(prefers-reduced-motion: reduce)");
  gsap.registerPlugin(ScrollTrigger);
  let ctx:gsap.Context|undefined,lenis:Lenis|undefined;
  const tick=(time:number)=>lenis?.raf(time*1000);
  if(!reduced.matches&&!reading&&!paused){
   lenis=new Lenis({duration:1.05,smoothWheel:true,anchors:true});lenisRef.current=lenis;
   lenis.on("scroll",ScrollTrigger.update);gsap.ticker.add(tick);
   ctx=gsap.context(()=>{gsap.utils.toArray<HTMLElement>(".reveal").forEach(el=>gsap.fromTo(el,{y:23,opacity:.68},{y:0,opacity:1,ease:"power2.out",duration:.6,scrollTrigger:{trigger:el,start:"top 91%",once:true}}));},view);
  }
  const scroll=()=>{const max=document.documentElement.scrollHeight-innerHeight;setProgress(max>0?scrollY/max:0);let current="home";for(const [id] of links){const e=document.getElementById(id);if(e&&e.getBoundingClientRect().top<innerHeight*.43)current=id;}setActive(current)};
  window.addEventListener("scroll",scroll,{passive:true});scroll();
  return()=>{window.removeEventListener("scroll",scroll);ctx?.revert();if(lenis){gsap.ticker.remove(tick);lenis.destroy();}lenisRef.current=null;};
 },[paused,reading]);
 useEffect(()=>{
  const key=(e:KeyboardEvent)=>{
   if((e.ctrlKey||e.metaKey)&&e.key.toLowerCase()==="k"){e.preventDefault();toTerminal();return}
   if(e.key==="Escape"){setMenu(false);document.activeElement instanceof HTMLElement&&document.activeElement.blur();return;}
   if(e.ctrlKey||e.metaKey||e.altKey||e.repeat||e.target instanceof HTMLInputElement||e.target instanceof HTMLTextAreaElement||e.target instanceof HTMLElement&&e.target.isContentEditable)return;
   const i=skills.findIndex(s=>s.key===e.key.toUpperCase());if(i>=0){setSelected(i);document.getElementById("skills")?.scrollIntoView({behavior:paused||reading?"instant":"smooth"});}
   if(e.key==="?"){toTerminal();}
  }; window.addEventListener("keydown",key);return()=>window.removeEventListener("keydown",key);
 },[paused,reading]);
 return <div ref={view} className={reading?"site reading":"site"}>
 <a href="#main" className="skip-link">跳到主要内容</a>
 <Particles paused={paused||reading}/>
 <header className="nav"><a className="brand" href="#home" aria-label="返回首页"><span className="brand-mark"><ScanLine size={22}/></span><span>ZF<span className="brand-accent">/</span>OS <small>V1.0</small></span></a>
 <nav className={menu?"nav-links open":"nav-links"} aria-label="页面导航">{links.map(([id,label])=><a onClick={()=>setMenu(false)} key={id} href={"#"+id} aria-current={active===id?"location":undefined} className={active===id?"active":""}>{label}</a>)}</nav>
 <div className="nav-tools"><button className="icon-button" title={paused?"恢复动效":"暂停动效"} aria-label={paused?"恢复动效":"暂停动效"} aria-pressed={paused} onClick={()=>setPaused(p=>!p)}>{paused?<Play size={17}/>:<Pause size={17}/>}</button><button className="icon-button" aria-label="阅读模式" aria-pressed={reading} title="阅读模式" onClick={()=>setReading(r=>!r)}><BookOpen size={17}/></button><button className="nav-terminal" onClick={toTerminal} title="打开终端 Ctrl+K"><TerminalIcon size={16}/><kbd>Ctrl K</kbd></button><button className="icon-button menu-toggle" aria-label={menu?"关闭菜单":"打开菜单"} aria-expanded={menu} onClick={()=>setMenu(m=>!m)}>{menu?<X/>:<Menu/>}</button></div>
 <div className="scroll-progress" style={{width:progress*100+"%"}}/></header>
 <main id="main">
 <section className="hero frame" id="home">
 <div className="hero-grid"/>
 <div className="hero-content">
 <div className="system-tag"><span className="pulse"/> SYSTEM ONLINE <span className="system-line"/> PERSONAL GROWTH OS</div>
 <p className="hero-overline">你好，我是</p><h1>{profile.name}<span className="name-dot">.</span></h1>
 <div className="english-name">{profile.english} <span>//</span> 个人成长档案</div>
 <p className="hero-role">{profile.major}<br/><span>机械设计 × Python × AI</span></p>
 <p className="hero-desc">从工程问题出发，用代码创造可能。<br/>记录学习、探索与成长的每一步。</p>
 <div className="hero-actions"><Magnetic href="#projects">探索我的成长 <ArrowDownRight size={18}/></Magnetic><Magnetic onClick={toTerminal} secondary><TerminalIcon size={18}/> 进入终端</Magnetic></div>
 <div className="hero-note"><span>01</span> / 01 <span className="mini-rule"/> V1.0 · 正在成长</div>
 </div>
 <div className="orb-zone"><div className="orb-crosshair"><i/><i/><i/><i/></div><div className="orb-meta"><Orbit size={15}/> ORBIT / 01 <span>RUNTIME</span></div><div className="orb-reticle"/><Orb paused={paused||reading}/><div className="orb-label"><span>CORE</span><b>GROWTH ENGINE</b></div><div className="orb-coordinates">X  /  Y  /  Z<br/><span>INTERACTIVE 3D OBJECT</span></div><div className="orb-bottom"><Activity size={14}/> <span>移动鼠标探索三维空间</span><span className="signal-bars">▂ ▃ ▅ ▇</span></div></div>
 <a className="scroll-cue" href="#about"><ArrowDown size={17}/> SCROLL TO EXPLORE</a>
 </section>
 <div className="status-strip"><span><i/> 状态：学习中</span><span>EDUCATION / 大一在读</span><span>FOCUS / 机械 · Python · AI</span><span>BUILD / V1.0.0</span></div>
 <section className="section frame" id="about">
 <SectionTitle n="01" english="ABOUT" title="关于我" detail="一切从好奇心和真实问题开始。"/>
 <div className="about-grid reveal"><div className="about-text"><div className="card-kicker"><span className="pulse"/> IDENTITY / ZF</div><h3>工程思维，<br/>智能探索。</h3><p>{profile.bio}</p><div className="about-sign">ZHANG FAN <span>／ 建立自己的成长轨迹</span></div></div><div className="about-data"><div className="data-heading"><Cpu size={17}/> PROFILE DATA <span>READ ONLY</span></div>{[["姓名",profile.name],["当前阶段",profile.stage],["专业",profile.major],["兴趣",profile.direction],["方向","自动化设计 / AI 赋能"]].map(([label,val])=><div className="data-row" key={label}><span>{label}</span><strong>{val}</strong></div>)}</div></div>
 <div className="timeline reveal"><div className="timeline-marker"><span/> <b>2026</b><small>大学阶段 · 当前</small></div><div className="timeline-info"><strong>开始专业学习与技术探索</strong><p>在机械专业学习的基础上，逐步接触 Python 和 AI，寻找三者交汇的实践问题。</p></div><div className="timeline-next"><span>下一站</span> <ChevronRight size={16}/> 真实实践，持续记录</div></div>
 </section>
 <section className="section frame" id="skills">
 <SectionTitle n="02" english="SKILL MATRIX" title="技能矩阵" detail="按下实体键盘 M、P、A、D，或者点击下方按键，了解我的学习方向。"/>
 <div className="skill-layout reveal"><div className="keyboard"><div className="keyboard-top"><span><Command size={16}/> INTERACTIVE KEYBOARD</span><span>INPUT READY <i/></span></div><div className="keys">{skills.map((s,i)=>{const Icon=Icons[i];return <button key={s.key} aria-pressed={selected===i} className={"keycap "+(selected===i?"selected":"")} onClick={()=>setSelected(i)}><span className="key-symbol">{s.key}</span><Icon size={22}/><strong>{s.name}</strong><small>{s.en}</small></button>})}</div><div className="keyboard-bottom"><span>KEYMAP / 4 MODULES</span><span>按键切换 · 点击同样有效</span></div></div>
 <motion.div key={selected} initial={{opacity:.55}} animate={{opacity:1}} transition={{duration:paused||reading?0:.2}} className="skill-detail"><div className="card-kicker"><span className="pulse"/> MODULE / {skills[selected].key}</div><h3>{skills[selected].name}</h3><span className="skill-status">{skills[selected].status}</span><p>{skills[selected].desc}</p><div className="skill-foot">学习状态按真实进度更新，不使用虚构熟练度。</div></motion.div></div><div className="print-skills">{skills.map(s=><div key={s.key}><strong>{s.name} · {s.status}</strong><p>{s.desc}</p></div>)}</div>
 </section>
 <section className="section frame" id="projects">
 <SectionTitle n="03" english="PROJECT LOG" title="项目与探索" detail="记录实际构建，也保留未来想做的事情。探索方向不等于已完成项目。"/>
 <div className="project-grid reveal">{projects.map(p=><article className={"project "+p.kind} key={p.id} onPointerMove={e=>{if(paused||reading||e.pointerType==="touch"||matchMedia("(prefers-reduced-motion: reduce)").matches)return;const r=e.currentTarget.getBoundingClientRect();e.currentTarget.style.transform=`perspective(900px) rotateX(${-(e.clientY-r.top-r.height/2)/r.height*5}deg) rotateY(${(e.clientX-r.left-r.width/2)/r.width*5}deg) translateY(-3px)`}} onPointerLeave={e=>{e.currentTarget.style.transform=""}}><div className="project-art"><span className="project-id">/{p.id}</span><div className="project-visual">{p.id==="01"?<><div className="mini-orb"/><Orbit size={65}/></>:p.id==="02"?<Settings2 size={76}/>:<Cpu size={76}/>}</div><span>{p.en}</span></div><div className="project-body"><div className="project-status"><i/>{p.status}</div><h3>{p.title}</h3><p>{p.desc}</p><div className="tag-row">{p.tags.map(t=><span key={t}>{t}</span>)}</div><button className="project-more" aria-expanded={expanded===p.id} onClick={()=>setExpanded(expanded===p.id?null:p.id)}> {expanded===p.id?"收起":"查看详情"} <ArrowUpRight size={16}/></button>{expanded===p.id&&<div className="project-extra">{p.kind==="current"?"网站为本次协作开发成果，交互与代码由 AI 辅助实现，不代表本人独立完成。":"目前仅为发展方向，未声称完成。后续有真实代码、过程或结果时再补充。"}</div>}</div></article>)}</div>
 </section>
 <section className="section frame terminal-section" id="terminal">
 <SectionTitle n="04" english="LIVE TERMINAL" title="交互终端" detail="以命令行方式读取我的成长档案。Ctrl / ⌘ + K 随时打开。"/>
 <div className="terminal-layout reveal"><div className="terminal-intro"><TerminalIcon size={31}/><h3>输入指令。<br/>发现更多。</h3><p>支持命令历史、Tab 补全及快捷按钮。这是本地模拟终端，不会执行系统指令。</p><div className="cmd-key"><kbd>Ctrl</kbd> + <kbd>K</kbd><span>打开终端</span></div></div><Terminal focusSignal={signal}/></div>
 </section>
 <section className="section frame contact-section" id="contact"><SectionTitle n="05" english="CONTACT" title="保持连接" detail="成长档案会不断更新。"/><div className="contact-panel reveal"><div><span className="card-kicker"><span className="pulse"/> NEXT CHAPTER</span><h3>下一次迭代，<br/>新的可能。</h3><p>目前尚未公开联系方式。后续由本人确认后更新。</p>{profile.email&&<a href={"mailto:"+profile.email}><Mail/> {profile.email}</a>}{profile.github&&<a href={profile.github}><Github/> GitHub</a>}</div><div className="contact-actions"><Magnetic onClick={()=>window.print()} secondary><Printer size={17}/> 打印 / 保存 PDF</Magnetic><Magnetic href="#home">返回首页 <ArrowUpRight size={17}/></Magnetic></div></div></section>
 </main>
 <footer className="footer frame"><span>© 2026 张凡 · ZF PERSONAL OS</span><span>V1.0 / {profile.updated}</span><span><i/> 持续成长</span></footer>
 </div>
}
