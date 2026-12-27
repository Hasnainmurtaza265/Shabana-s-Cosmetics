import { useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowDown, ArrowRight, ArrowUpRight, Check, Menu, Minus, Plus, ShoppingBag, X } from "lucide-react";
import BlurText from "./components/reactbits/BlurText";
import AnimatedContent from "./components/reactbits/AnimatedContent";
import SpotlightCard from "./components/reactbits/SpotlightCard";
import "./style.css";

const products = [
  { id: 1, name: "Rose Velvet Wax", subtitle: "THE SIGNATURE", price: 1299, shade: "rose", tag: "BESTSELLER", description: "A soft, beautiful everyday favourite." },
  { id: 2, name: "Berry Bloom Wax", subtitle: "THE FRUIT EDIT", price: 1199, shade: "berry", tag: "CUSTOMER FAVOURITE", description: "A bold little favourite with personality." },
  { id: 3, name: "Vanilla Silk Wax", subtitle: "THE COMFORT EDIT", price: 1399, shade: "vanilla", tag: "JUST ARRIVED", description: "A warm, understated classic." }
];
const money = n => "Rs. " + n.toLocaleString("en-PK");

function WaxProduct({ shade="rose", compact=false }) {
  return <div className={`wax-object wax-${shade} ${compact ? "wax-compact" : ""}`} aria-hidden="true">
    <div className="wax-cap"><span /></div>
    <div className="wax-pot"><div className="wax-cream" /><div className="wax-sticker"><small>SHABANA’S</small><b>{shade === "rose" ? "ROSE VELVET" : shade === "berry" ? "BERRY BLOOM" : "VANILLA SILK"}</b><i>WAX STUDIO · 250G</i></div><div className="wax-glint" /></div>
    <div className="wax-ground" />
  </div>;
}

export default function App() {
  const [cart,setCart]=useState([]);
  const [cartOpen,setCartOpen]=useState(false);
  const [menuOpen,setMenuOpen]=useState(false);
  const [active,setActive]=useState(0);
  const [toast,setToast]=useState("");
  const [name,setName]=useState("");
  const [phone,setPhone]=useState("");
  const [address,setAddress]=useState("");
  const count=cart.reduce((s,p)=>s+p.qty,0);
  const total=cart.reduce((s,p)=>s+p.price*p.qty,0);
  const orderLines=useMemo(()=>cart.map(p=>p.name+" x "+p.qty+" — "+money(p.price)).join("\n"),[cart]);
  const add=(product)=>{setCart(old=>old.some(p=>p.id===product.id)?old.map(p=>p.id===product.id?{...p,qty:p.qty+1}:p):[...old,{...product,qty:1}]);setToast(product.name+" added to your bag");window.setTimeout(()=>setToast(""),2200);};
  const changeQty=(id,delta)=>setCart(old=>old.map(p=>p.id===id?{...p,qty:Math.max(1,p.qty+delta)}:p));
  const checkout=e=>{e.preventDefault();const msg=`Hello Shabana's Cosmetics!\nName: ${name}\nPhone: ${phone}\nAddress: ${address}\n\nOrder:\n${orderLines}\n\nTotal: ${money(total)}`;window.open("https://wa.me/?text="+encodeURIComponent(msg),"_blank","noopener,noreferrer");};
  return <div className="sc-store">
    <div className="topline"><span>COMPLIMENTARY CARE, ALWAYS</span><span>THE WAX STUDIO <i>✳</i> MADE WITH LOVE</span><span>DISCOVER YOUR NEW FAVOURITE</span></div>
    <header className="sc-header">
      <button className="menu-toggle" onClick={()=>setMenuOpen(!menuOpen)} aria-label="Toggle menu">{menuOpen?<X/>:<Menu/>}</button>
      <a className="sc-logo" href="#home"><span className="logo-mark">S.</span><span>SHABANA’S<small>WAX STUDIO</small></span></a>
      <nav className={menuOpen?"sc-nav is-open":"sc-nav"}><a href="#home" onClick={()=>setMenuOpen(false)}>HOME</a><a href="#shop" onClick={()=>setMenuOpen(false)}>SHOP ALL</a><a href="#ritual" onClick={()=>setMenuOpen(false)}>THE WAX EDIT</a><a href="#about" onClick={()=>setMenuOpen(false)}>OUR STORY</a></nav>
      <button className="bag-button" onClick={()=>setCartOpen(true)}><ShoppingBag size={17}/><span>BAG</span><b>{count}</b></button>
    </header>
    <main>
      <section className="sc-hero" id="home">
        <div className="hero-copy">
          <div className="eyebrow"><span/> A MORE BEAUTIFUL EVERYDAY</div>
          <BlurText text="A little ritual." className="hero-title" delay={80}/>
          <h1>Made to feel<br/><em>like you.</em></h1>
          <p>Meet your new wax favourites. Thoughtfully presented, beautifully simple, and made to make everyday feel a little more special.</p>
          <div className="hero-actions"><a href="#shop" className="primary-cta">SHOP THE COLLECTION <ArrowUpRight size={16}/></a><a className="text-cta" href="#about">OUR LITTLE STORY <ArrowRight size={14}/></a></div>
          <div className="hero-bottom-note"><span>01 / 03</span><i/> SMALL MOMENTS. LOVELY FEELINGS.</div>
        </div>
        <div className="hero-stage">
          <div className="hero-backdrop"><div className="hero-sun"/><div className="hero-ring ring-a"/><div className="hero-ring ring-b"/><div className="hero-product"><WaxProduct shade="rose"/></div><div className="hero-side-label">SHABANA’S · THE WAX STUDIO</div><div className="hero-seal"><span>THE</span><b>WAX<br/>EDIT</b><i>✳</i></div><div className="hero-product-caption"><small>01 — SIGNATURE COLLECTION</small><b>Rose Velvet Wax</b></div></div>
          <div className="hero-index">EST. WITH<br/>A LITTLE LOVE</div>
        </div>
        <a className="scroll-cue" href="#shop"><span>SCROLL TO EXPLORE</span><ArrowDown size={14}/></a>
      </section>
      <div className="sc-marquee"><div>THE WAX EDIT <i>✳</i> A LITTLE LUXURY <i>✳</i> YOUR MOMENT, YOUR WAY <i>✳</i> THE WAX EDIT <i>✳</i> A LITTLE LUXURY <i>✳</i></div></div>
      <section className="shop-section" id="shop">
        <div className="section-heading"><div><div className="eyebrow"><span/> THE GOOD STUFF</div><h2>Find your <em>favourite.</em></h2></div><p>Three little wax favourites. Each with its own personality. Which one feels like you?</p></div>
        <div className="sc-products">{products.map((p,i)=><AnimatedContent key={p.id} delay={i*.12} distance={35}><SpotlightCard className="sc-product-card"><button className={"product-visual visual-"+p.shade} onClick={()=>{setActive(i);document.getElementById("ritual")?.scrollIntoView({behavior:"smooth"});}} aria-label={"View "+p.name}><span className="product-tag">{p.tag}</span><span className="product-no">0{i+1}</span><div className="product-aura"/><WaxProduct shade={p.shade}/><span className="view-product">DISCOVER <ArrowUpRight size={14}/></span></button><div className="product-details"><div><small>{p.subtitle}</small><h3>{p.name}</h3><p>{p.description}</p></div><b>{money(p.price)}</b></div><button className="add-product" onClick={()=>add(p)}>ADD TO BAG <Plus size={15}/></button></SpotlightCard></AnimatedContent>)}</div>
        <div className="shop-foot"><span>SHABANA’S WAX STUDIO</span><span>MADE WITH LOVE <i>✳</i></span></div>
      </section>
      <section className="ritual-section" id="ritual"><div className="ritual-intro"><div className="eyebrow"><span/> YOUR LITTLE WAX EDIT</div><h2>Choose your<br/><em>kind of lovely.</em></h2><p>Explore the collection and find the one that belongs in your ritual.</p></div><div className="ritual-picker"><div className="ritual-tabs">{products.map((p,i)=><button key={p.id} onClick={()=>setActive(i)} className={active===i?"active":""}><span>0{i+1}</span>{p.name}<ArrowRight size={15}/></button>)}</div><div className={"ritual-display display-"+products[active].shade}><div className="ritual-orbit"/><WaxProduct shade={products[active].shade}/><span>THE SHABANA’S EDIT · 0{active+1}</span></div><div className="ritual-info"><small>THE ONE YOU PICKED</small><h3>{products[active].name}</h3><p>{products[active].description} A lovely little addition to your wax collection.</p><b>{money(products[active].price)}</b><button className="gold-cta" onClick={()=>add(products[active])}>MAKE IT YOURS <ArrowUpRight size={16}/></button></div></div></section>
      <section className="about-section" id="about"><div className="about-art"><div className="about-frame"><span>A LITTLE NOTE FROM US</span><strong>LOVE THE<br/>LITTLE<br/><em>THINGS.</em></strong><small>SHABANA’S WAX STUDIO</small></div><i>✳</i></div><div className="about-copy"><div className="eyebrow"><span/> OUR LITTLE STORY</div><h2>It’s the little<br/>things that <em>matter.</em></h2><p>At Shabana’s, we believe everyday rituals deserve a little extra love. We’re bringing together a considered collection of wax favourites with a simple idea: make the ordinary feel a little more lovely.</p><a href="#shop" className="text-cta">MEET THE COLLECTION <ArrowRight size={14}/></a></div></section>
      <section className="final-cta"><div className="final-star">✳</div><div className="eyebrow"><span/> A LITTLE LOVELY IS WAITING</div><h2>Your next favourite<br/><em>is right here.</em></h2><a href="#shop" className="light-cta">SHOP THE WAX EDIT <ArrowUpRight size={16}/></a></section>
    </main>
    <footer className="sc-footer"><a className="sc-logo footer-logo" href="#home"><span className="logo-mark">S.</span><span>SHABANA’S<small>WAX STUDIO</small></span></a><p>A little luxury in every jar.</p><div className="footer-nav"><a href="#shop">SHOP</a><a href="#about">OUR STORY</a><a href="https://wa.me/" target="_blank" rel="noreferrer">CONTACT</a></div><small>© {new Date().getFullYear()} SHABANA’S WAX STUDIO. ALL RIGHTS RESERVED.</small></footer>
    <AnimatePresence>{toast&&<motion.div className="sc-toast" initial={{opacity:0,y:18}} animate={{opacity:1,y:0}} exit={{opacity:0,y:18}}><Check size={16}/>{toast}</motion.div>}</AnimatePresence>
    <AnimatePresence>{cartOpen&&<><motion.button className="drawer-shade" aria-label="Close bag" onClick={()=>setCartOpen(false)} initial={{opacity:0}} animate={{opacity:1}} exit={{opacity:0}}/><motion.aside className="bag-drawer" initial={{x:"100%"}} animate={{x:0}} exit={{x:"100%"}}><div className="drawer-head"><div><small>YOUR LITTLE TREATS</small><h3>Your bag <i>({count})</i></h3></div><button onClick={()=>setCartOpen(false)} aria-label="Close"><X/></button></div>{cart.length===0?<div className="empty-cart"><ShoppingBag size={34}/><h3>Your bag is waiting.</h3><p>Find a little lovely to get started.</p><button className="primary-cta" onClick={()=>setCartOpen(false)}>EXPLORE THE SHOP</button></div>:<><div className="drawer-items">{cart.map(p=><div className="drawer-item" key={p.id}><div className="drawer-thumb"><WaxProduct shade={p.shade} compact/></div><div className="drawer-item-info"><b>{p.name}</b><span>{money(p.price)}</span><div className="qty-control"><button onClick={()=>changeQty(p.id,-1)}><Minus size={12}/></button>{p.qty}<button onClick={()=>changeQty(p.id,1)}><Plus size={12}/></button></div></div><button className="remove-item" onClick={()=>setCart(old=>old.filter(x=>x.id!==p.id))}>REMOVE</button></div>)}</div><div className="drawer-checkout"><div className="subtotal"><span>SUBTOTAL</span><b>{money(total)}</b></div><p>Delivery charges will be confirmed with your order.</p><form onSubmit={checkout}><input required placeholder="Your name" value={name} onChange={e=>setName(e.target.value)}/><input required placeholder="WhatsApp phone number" value={phone} onChange={e=>setPhone(e.target.value)}/><textarea required placeholder="Delivery address" value={address} onChange={e=>setAddress(e.target.value)}/><button className="primary-cta" type="submit">ORDER ON WHATSAPP <ArrowUpRight size={15}/></button></form></div></>}</motion.aside></>}</AnimatePresence>
  </div>;
}
