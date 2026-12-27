import { useMemo, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ShoppingBag, Menu, X, Sparkles, ArrowUpRight, MessageCircle, Heart, Plus, Minus, Check, ChevronRight } from 'lucide-react';
import ProductScene from './components/ProductScene.jsx';

const products = [
  { id: 1, name: 'Velvet Rose Wax', category: 'Signature Collection', price: 1299, note: 'A soft, romantic ritual', tone: 'rose', tag: 'BESTSELLER', detail: 'The signature pick for your self-care shelf.' },
  { id: 2, name: 'Berry Bliss Wax', category: 'Fruit Collection', price: 1199, note: 'Sweet, playful and bright', tone: 'berry', tag: 'NEW DROP', detail: 'A playful favourite with a berry-inspired look.' },
  { id: 3, name: 'Vanilla Cloud Wax', category: 'Comfort Collection', price: 1399, note: 'Warm comfort in a jar', tone: 'cream', tag: 'LOVED', detail: 'A warm, soft addition to your everyday ritual.' }
];
const money = n => 'Rs. ' + n.toLocaleString('en-PK');

export default function App() {
  const [cart, setCart] = useState([]);
  const [cartOpen, setCartOpen] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [toast, setToast] = useState('');
  const [liked, setLiked] = useState([]);
  const [active, setActive] = useState(0);
  const [orderName, setOrderName] = useState('');
  const [orderPhone, setOrderPhone] = useState('');
  const [orderAddress, setOrderAddress] = useState('');
  const selected = products[active];
  const count = cart.reduce((n, item) => n + item.qty, 0);
  const total = cart.reduce((n, item) => n + item.price * item.qty, 0);
  const orderMessage = useMemo(() => cart.map(i => `${i.name} x ${i.qty} — ${money(i.price * i.qty)}`).join('%0A'), [cart]);
  const whatsapp = 'https://wa.me/?text=' + encodeURIComponent('Hi! I would like to know more about Shabana’s Cosmetics wax collection.');

  function add(item) {
    setCart(old => old.some(i => i.id === item.id) ? old.map(i => i.id === item.id ? { ...i, qty: i.qty + 1 } : i) : [...old, { ...item, qty: 1 }]);
    setToast(item.name + ' added to your bag');
    setTimeout(() => setToast(''), 2200);
  }
  function changeQty(id, amount) { setCart(old => old.map(i => i.id === id ? { ...i, qty: Math.max(1, i.qty + amount) } : i)); }
  function checkout(e) {
    e.preventDefault();
    const details = `Hello Shabana's Cosmetics!%0AName: ${encodeURIComponent(orderName)}%0APhone: ${encodeURIComponent(orderPhone)}%0AAddress: ${encodeURIComponent(orderAddress)}%0A%0AOrder:%0A${orderMessage}%0A%0ATotal: ${money(total)}`;
    window.open('https://wa.me/?text=' + details, '_blank');
  }

  return <div className="site-shell luxe-site">
    <div className="topline"><span>THE WAX EDITION</span><span>✦</span><span>MADE FOR YOUR LITTLE RITUALS</span><span className="topline-right">A LITTLE SELF-CARE, A LOT OF LOVE</span></div>
    <header className="header luxe-header">
      <button className="icon-btn mobile-menu" onClick={() => setMenuOpen(!menuOpen)} aria-label="Toggle menu">{menuOpen ? <X /> : <Menu />}</button>
      <a className="brand luxe-brand" href="#home"><span className="brand-mark">S</span><span>SHABANA'S<small>COSMETICS · WAX STUDIO</small></span></a>
      <nav className={menuOpen ? 'nav nav-open' : 'nav'}>
        <a href="#home" onClick={() => setMenuOpen(false)}>Home</a><a href="#collection" onClick={() => setMenuOpen(false)}>The Wax Edit</a><a href="#experience" onClick={() => setMenuOpen(false)}>Find Your Wax</a><a href="#story" onClick={() => setMenuOpen(false)}>Our Story</a>
      </nav>
      <button className="bag-btn luxe-bag" onClick={() => setCartOpen(true)}><ShoppingBag size={17}/> <span>Bag</span><b>{count}</b></button>
    </header>

    <main>
      <section className="hero luxe-hero" id="home">
        <div className="hero-backdrop-word">SHABANA</div>
        <div className="hero-copy luxe-copy">
          <div className="eyebrow"><Sparkles size={13}/> THE ART OF YOUR WAX RITUAL</div>
          <h1>A little jar.<br/><em>A lovely ritual.</em></h1>
          <p>Meet the wax collection made to bring a little more beauty to your everyday self-care moments.</p>
          <div className="hero-actions"><a className="primary-btn luxe-primary" href="#collection">Explore the wax edit <ArrowUpRight size={17}/></a><a className="text-link" href="#story">Our story <span>↗</span></a></div>
          <div className="hero-index"><b>01</b><span></span> THE SIGNATURE COLLECTION</div>
        </div>
        <div className="hero-art luxe-art">
          <div className="hero-orb orb-a"></div><div className="hero-orb orb-b"></div>
          <div className="hero-ribbon">THE WAX EDIT · EST. WITH LOVE</div>
          <div className="hero-jar"><ProductScene tone="rose"/></div>
          <div className="hero-side-note"><span>01 / 03</span><b>VELVET<br/>ROSE WAX</b><small>THE SIGNATURE PICK</small></div>
          <div className="hero-seal">S<br/><small>SC</small></div>
        </div>
        <div className="hero-bottom"><span>SCROLL TO DISCOVER</span><span>✦</span><span>BEAUTY IN EVERY DETAIL</span></div>
      </section>

      <section className="marquee"><div>THE WAX EDIT <i>✦</i> YOUR RITUAL, YOUR WAY <i>✦</i> A LITTLE LOVE IN EVERY JAR <i>✦</i> THE WAX EDIT <i>✦</i></div></section>

      <section className="collection luxe-section" id="collection">
        <div className="section-heading luxe-heading"><div><span className="eyebrow">CURATED WITH CARE</span><h2>Discover the<br/><em>wax collection.</em></h2></div><p>Three little favourites. One lovely ritual. Find the jar that feels like you.</p></div>
        <div className="product-grid luxe-grid">{products.map((p, index) => <motion.article className="product-card luxe-card" key={p.id} initial={{ opacity: 0, y: 35 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: index * .12 }}>
          <button className="product-visual luxe-visual" onClick={() => { setActive(index); document.getElementById('experience')?.scrollIntoView({ behavior: 'smooth' }); }} aria-label={'View ' + p.name}>
            <span className="product-tag">{p.tag}</span><span className="visual-number">0{index + 1}</span><span className="visual-ring"></span><ProductScene tone={p.tone} small/><span className="visual-open">EXPLORE <ArrowUpRight size={13}/></span>
          </button>
          <div className="product-info luxe-info"><div><span className="product-category">{p.category}</span><h3>{p.name}</h3><p>{p.note}</p></div><strong>{money(p.price)}</strong></div>
          <div className="card-actions"><button className="add-btn luxe-add" onClick={() => add(p)}><Plus size={15}/> Add to bag</button><button className={liked.includes(p.id) ? 'heart-btn liked' : 'heart-btn'} onClick={() => setLiked(old => old.includes(p.id) ? old.filter(x => x !== p.id) : [...old, p.id])} aria-label="Add to wishlist"><Heart size={17} fill={liked.includes(p.id) ? 'currentColor' : 'none'}/></button></div>
        </motion.article>)}</div>
        <div className="collection-foot"><span>THE SHABANA'S SELECTION</span><span>03 SIGNATURE FAVOURITES</span></div>
      </section>

      <section className="experience" id="experience">
        <div className="experience-head"><span className="eyebrow">YOUR PICK. YOUR RITUAL.</span><h2>Meet your <em>favourite.</em></h2><p>Choose a jar to explore its look and details.</p></div>
        <div className="experience-stage">
          <div className="experience-tabs">{products.map((p, i) => <button key={p.id} className={active === i ? 'experience-tab active' : 'experience-tab'} onClick={() => setActive(i)}><span>0{i + 1}</span>{p.name}<ChevronRight size={15}/></button>)}</div>
          <div className="experience-product"><div className="experience-glow"></div><ProductScene tone={selected.tone}/><span className="stage-caption">SHABANA'S COSMETICS · {selected.category.toUpperCase()}</span></div>
          <div className="experience-detail"><span className="eyebrow">THE SELECTED JAR</span><h3>{selected.name}</h3><p>{selected.detail}</p><div className="detail-price">{money(selected.price)}</div><button className="primary-btn luxe-primary" onClick={() => add(selected)}>Add to your bag <ArrowUpRight size={17}/></button><div className="detail-foot">A LITTLE TREAT, PICKED WITH LOVE <span>✦</span></div></div>
        </div>
      </section>

      <section className="story luxe-story" id="story"><div className="story-art"><div className="story-frame"><span>THE LITTLE THINGS</span><b>MAKE<br/>IT A<br/><i>RITUAL.</i></b><small>SHABANA'S COSMETICS</small></div><div className="story-orbit"></div></div><div className="story-copy"><span className="eyebrow">A NOTE FROM US</span><h2>Beauty lives in<br/>the <em>little moments.</em></h2><p>Shabana's Cosmetics is all about celebrating your own little self-care ritual. Thoughtfully presented wax favourites, made to add a touch of joy to your everyday routine.</p><a className="text-link" href="#collection">Explore our collection <span>↗</span></a></div></section>

      <section className="closing"><span className="eyebrow">A LITTLE SELF-CARE, A LOT OF LOVE</span><h2>Your ritual<br/><em>starts here.</em></h2><a className="light-btn" href="#collection">Shop the wax edit <ArrowUpRight size={17}/></a><div className="closing-mark">S</div></section>
    </main>
    <footer className="footer luxe-footer"><a className="brand luxe-brand" href="#home"><span className="brand-mark">S</span><span>SHABANA'S<small>COSMETICS · WAX STUDIO</small></span></a><p>Beauty in every detail. Made with love.</p><div><a href="#collection">The Wax Edit</a><a href="#story">Our Story</a><a href={whatsapp} target="_blank" rel="noreferrer">Contact</a></div><small>© {new Date().getFullYear()} Shabana's Cosmetics. All rights reserved.</small></footer>

    <AnimatePresence>{toast && <motion.div className="toast" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: 20 }}><Check size={17}/>{toast}</motion.div>}</AnimatePresence>
    <AnimatePresence>{cartOpen && <><motion.div className="drawer-scrim" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={() => setCartOpen(false)}/><motion.aside className="cart-drawer" initial={{ x: '100%' }} animate={{ x: 0 }} exit={{ x: '100%' }}><div className="drawer-head"><div><span className="eyebrow">YOUR LITTLE TREATS</span><h3>Your bag <span>({count})</span></h3></div><button className="icon-btn" onClick={() => setCartOpen(false)}><X/></button></div>
      {cart.length === 0 ? <div className="empty-cart"><ShoppingBag size={35}/><h3>Your bag is waiting.</h3><p>Add something lovely to get started.</p><button className="primary-btn luxe-primary" onClick={() => setCartOpen(false)}>Explore collection</button></div> : <><div className="cart-items">{cart.map(item => <div className="cart-item" key={item.id}><div className={'cart-thumb visual-' + item.tone}><ProductScene tone={item.tone} small/></div><div className="cart-item-info"><b>{item.name}</b><span>{money(item.price)}</span><div className="qty-control"><button onClick={() => changeQty(item.id, -1)}><Minus size={13}/></button><span>{item.qty}</span><button onClick={() => changeQty(item.id, 1)}><Plus size={13}/></button></div></div><button className="remove-item" onClick={() => setCart(old => old.filter(i => i.id !== item.id))}>Remove</button></div>)}</div><div className="cart-bottom"><div className="subtotal"><span>Subtotal</span><b>{money(total)}</b></div><p>Delivery charges can be confirmed when you place your order.</p><form onSubmit={checkout} className="checkout-form"><input required placeholder="Your name" value={orderName} onChange={e => setOrderName(e.target.value)}/><input required placeholder="WhatsApp phone number" value={orderPhone} onChange={e => setOrderPhone(e.target.value)}/><textarea required placeholder="Delivery address" value={orderAddress} onChange={e => setOrderAddress(e.target.value)}/><button className="primary-btn luxe-primary" type="submit">Order via WhatsApp <ArrowUpRight size={17}/></button></form></div></>}
    </motion.aside></>}</AnimatePresence>
  </div>;
}