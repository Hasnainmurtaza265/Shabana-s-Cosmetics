import { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
export default function AnimatedContent({children,className="",delay=0,distance=28}) {
 const ref=useRef(null);const [visible,setVisible]=useState(false);
 useEffect(()=>{const node=ref.current;if(!node)return;const observer=new IntersectionObserver(([entry])=>{if(entry.isIntersecting){setVisible(true);observer.disconnect()}},{threshold:.12});observer.observe(node);return()=>observer.disconnect()},[]);
 return <motion.div ref={ref} className={className} initial={{opacity:0,y:distance,filter:"blur(8px)"}} animate={visible?{opacity:1,y:0,filter:"blur(0px)"}:{}} transition={{duration:.75,delay,ease:[.22,1,.36,1]}}>{children}</motion.div>;
}
