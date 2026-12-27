import { useEffect, useState } from "react";
import { motion } from "framer-motion";
export default function BlurText({text="",className="",delay=60,duration=.8}) {
 const [ready,setReady]=useState(false);
 useEffect(()=>{const id=requestAnimationFrame(()=>setReady(true));return()=>cancelAnimationFrame(id)},[]);
 return <span className={className} aria-label={text} style={{display:"inline-block"}}>{text.split(" ").map((word,i)=><motion.span key={i} aria-hidden="true" initial={{filter:"blur(12px)",opacity:0,y:12}} animate={ready?{filter:"blur(0px)",opacity:1,y:0}:{}} transition={{duration,delay:i*delay/1000,ease:[.22,1,.36,1]}} style={{display:"inline-block",marginRight:".18em"}}>{word}</motion.span>)}</span>;
}
