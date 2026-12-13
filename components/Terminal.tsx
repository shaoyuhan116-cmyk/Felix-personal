"use client";
import {useEffect,useRef,useState} from "react";
import {profile,skills,projects} from "../data/profile";

const commands=["help","about","skills","projects","contact","clear","whoami","version"];
export default function Terminal({focusSignal}:{focusSignal:number}){
 const [lines,setLines]=useState([{kind:"system",text:"ZF Personal OS [Version 1.0.0]"},{kind:"output",text:"连接成功。输入 help 查看命令，或点击下方快捷命令。"}]);
 const [value,setValue]=useState(""), [history,setHistory]=useState<string[]>([]), [cursor,setCursor]=useState(-1);
 const input=useRef<HTMLInputElement>(null),output=useRef<HTMLDivElement>(null);
 useEffect(()=>{if(focusSignal>0)input.current?.focus({preventScroll:true});},[focusSignal]);
 useEffect(()=>{if(output.current)output.current.scrollTop=output.current.scrollHeight},[lines]);
 const run=(raw:string)=>{
   const cmd=raw.trim().toLowerCase();if(!cmd)return;
   setHistory(h=>[...h,raw]);setCursor(-1);setValue("");
   if(cmd==="clear"){setLines([]);return;}
   const mapping:Record<string,string>={help:"可用指令：help · about · skills · projects · contact · whoami · version · clear",about:profile.bio,skills:skills.map(s=>s.name+" ["+s.status+"]").join(" / "),projects:projects.map(p=>p.title+" — "+p.status).join("\n"),contact:profile.email||"联系方式尚未公开。",whoami:profile.name+" | "+profile.stage+" | "+profile.major,version:"ZF Personal OS v"+profile.version+" · "+profile.updated};
   setLines(l=>[...l,{kind:"command",text:"guest@zf-os:~$ "+raw},{kind:"output",text:Object.hasOwn(mapping,cmd)?mapping[cmd]:"未识别的命令。输入 help 查看支持的命令。"}]);
 };
 return <div className="terminal-window"><div className="terminal-bar"><span className="traffic"><i/><i/><i/></span><span>guest@zf-os: ~</span><span className="live"><i/> ONLINE</span></div>
 <div className="terminal-output" role="log" aria-live="polite" ref={output}>{lines.map((l,i)=><p className={l.kind} key={i}>{l.text}</p>)}</div>
 <form className="terminal-input" onSubmit={e=>{e.preventDefault();run(value)}}><label htmlFor="command-input">guest@zf-os:~$</label><input id="command-input" ref={input} autoComplete="off" spellCheck={false} value={value} onChange={e=>setValue(e.target.value)} placeholder="输入命令..." onKeyDown={e=>{if(e.key==="ArrowUp"&&history.length){e.preventDefault();const i=cursor<0?history.length-1:Math.max(0,cursor-1);setCursor(i);setValue(history[i]);}if(e.key==="ArrowDown"&&cursor>=0){e.preventDefault();const i=cursor+1;setCursor(i>=history.length?-1:i);setValue(history[i]||"");}if(e.key==="Tab"&&value){const m=commands.filter(c=>c.startsWith(value.toLowerCase()));if(m.length===1){e.preventDefault();setValue(m[0]);}}}}/><button type="submit" aria-label="运行命令">↵</button></form>
 <div className="terminal-shortcuts">{commands.filter(c=>!["whoami","version"].includes(c)).map(c=><button key={c} onClick={()=>run(c)}>{c}</button>)}</div>
 </div>
}
