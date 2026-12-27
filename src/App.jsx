import { useEffect, useMemo, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ShoppingBag, Menu, X, Sparkles, ArrowUpRight, MessageCircle, Heart, Volume2, VolumeX, Plus, Minus, Check } from 'lucide-react';

const products = [
  { id: 1, name: 'Velvet Rose Wax', category: 'Signature Collection', price: 1299, note: 'A soft, romantic ritual', tone: 'rose', tag: 'BESTSELLER' },
  { id: 2, name: 'Berry Bliss Wax', category: 'Fruit Collection', price: 1199, note: 'Sweet, playful and bright', tone: 'berry', tag: 'NEW DROP' },
  { id: 3, name: 'Vanilla Cloud Wax', category: 'Comfort Collection', price: 1399, note: 'Warm comfort in a jar', tone: 'cream', tag: 'CUSTOMER LOVE' }
];
const money = n => 'Rs. ' + n.toLocaleString('en-PK');

function WaxJar({ tone = 'rose', small = false }) {
  return <div className={`jar-scene ${small ? 'jar-small' : ''}`} aria-label="Decorative wax jar">
    <div className="jar-shadow" />
    <div className="jar-lid"><span /></div>
    <div className={`jar-body ${tone}`}>
      <div className="jar-gloss" /><div className="jar-label"><small>SHABANA'S</small><b>COSMETICS</b><i>beauty ritual</i></div>
    </div>
    <div className="jar-base" />
  </div>;
}

export default function App() {
  const [cart, setCart] = useState([]);
  const [cartOpen, setCartOpen] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [sound, setSound] = useState(false);
  const [toast, setToast] = useState('');
  const [liked, setLiked] = useState([]);
  const [orderName, setOrderName] = useState('');
  const [orderPhone, setOrderPhone] = useState('');
  const [orderAddress, setOrderAddress] = useState('');
  const count = cart.reduce((n, item) => n + item.qty, 0);
  const total = cart.reduce((n, item) => n + item.price * item.qty, 0);
  const whatsapp = 'https://wa.me/?text=' + encodeURIComponent('Hi! I would like to order from Shabana’s Cosmetics.');
  const orderMessage = useMemo(() => cart.map(i => `${i.name} x ${i.qty} — ${money(i.price * i.qty)}`).join('%0A'), [cart]);

  useEffect(() => {
    const observer = new IntersectionObserver(entries => entries.forEach(e => { if (e.isIntersecting) e.target.classList.add('in-view'); }), { threshold: .12 });
    document.querySelectorAll('.reveal').forEach(el => observer.observe(el));
    return () => observer.disconnect();
  }, []);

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

  return <div className="site-shell">
    <div className="announcement">A LITTLE SELF-CARE, A LOT OF LOVE <span>✦</span> MADE FOR YOUR BEAUTY RITUALS</div>
    <header className="header">
      <button className="icon-btn mobile-menu" onClick={() => setMenuOpen(!menuOpen)} aria-label="Toggle menu">{menuOpen ? <X /> : <Menu />}</button>
      <a className="brand" href="#home"><span className="brand-mark">S</span><span>SHABANA'S<small>COSMETICS</small></span></a>
      <nav className={menuOpen ? 'nav nav-open' : 'nav'}>
        <a href="#home" onClick={() => setMenuOpen(false)}>Home</a><a href="#collection" onClick={() => setMenuOpen(false)}>Shop</a><a href="#story" onClick={() => setMenuOpen(false)}>Our Story</a><a href="#ritual" onClick={() => setMenuOpen(false)}>The Ritual</a>
      </nav>
      <div className="header-actions"><button className="icon-btn sound-btn" onClick={() => setSound(!sound)} aria-label="Toggle sound">{sound ? <Volume2 /> : <VolumeX />}</button><button className="bag-btn" onClick={() => setCartOpen(true)}><ShoppingBag size={18}/> <span>Bag</span><b>{count}</b></button></div>
    </header>

    <main>
      <section className="hero" id="home">
        <div className="hero-orbit orbit-one"/><div className="hero-orbit orbit-two"/>
        <div className="hero-copy">
          <motion.div initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: .7 }} className="eyebrow"><Sparkles size={14}/> YOUR MOMENT. YOUR GLOW.</motion.div>
          <motion.h1 initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: .12, duration: .8 }}>Beauty is a<br/><em>little ritual.</em></motion.h1>
          <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: .3 }}>A softer touch, a sweeter moment, a little time just for you. Discover your new favourite self-care ritual.</motion.p>
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: .45 }} className="hero-actions"><a className="primary-btn" href="#collection">Explore the collection <ArrowUpRight size={17}/></a><a className="text-link" href="#story">Our story <span>↗</span></a></motion.div>
          <div className="hero-footnote"><span className="tiny-stars">✦ ✧ ✦</span> MADE WITH CARE, PICKED WITH LOVE</div>
        </div>
        <div className="hero-art">
          <div className="art-halo"/><div className="liquid liquid-back"/><div className="liquid liquid-front"/>
          <div className="petal petal-a"/><div className="petal petal-b"/><div className="petal petal-c"/>
          <div className="berry berry-a"/><div className="berry berry-b"/>
          <div className="hero-jar-wrap"><WaxJar/></div>
          <div className="floating-note note-top"><span>✧</span> A MOMENT FOR YOU</div><div className="floating-note note-bottom">LOVE YOUR SKIN. LOVE YOURSELF.</div>
          <div className="art-caption">THE SIGNATURE<br/><i>self-care edit</i></div>
        </div>
        <div className="hero-scroll"><span/> SCROLL TO DISCOVER</div>
      </section>

      <section className="ticker"><div>GLOW IN YOUR OWN WAY <span>✦</span> LITTLE RITUALS, LOVELY RESULTS <span>✦</span> MADE WITH LOVE <span>✦</span> GLOW IN YOUR OWN WAY <span>✦</span></div></section>

      <section className="collection section-pad" id="collection">
        <div className="section-heading reveal"><div><span className="eyebrow">THE GOOD STUFF</span><h2>Find your <em>feel-good.</em></h2></div><p>Thoughtfully picked favourites to make your everyday ritual feel a little more special.</p></div>
        <div className="product-grid">{products.map((p, index) => <motion.article className="product-card reveal" key={p.id} initial={{ opacity: 0, y: 35 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: index * .12 }}>
          <div className={`product-visual visual-${p.tone}`}><span className="product-tag">{p.tag}</span><button className={liked.includes(p.id) ? 'heart-btn liked' : 'heart-btn'} onClick={() => setLiked(old => old.includes(p.id) ? old.filter(x => x !== p.id) : [...old, p.id])}><Heart size={17} fill={liked.includes(p.id) ? 'currentColor' : 'none'}/></button><WaxJar tone={p.tone} small/><span className="visual-spark">✧</span></div>
          <div className="product-info"><div><span className="product-category">{p.category}</span><h3>{p.name}</h3><p>{p.note}</p></div><strong>{money(p.price)}</strong></div>
          <button className="add-btn" onClick={() => add(p)}><Plus size={16}/> Add to bag</button>
        </motion.article>)}</div>
        <p className="catalog-note">Product names, prices and availability shown here are starter content and can be updated from the admin panel.</p>
      </section>

      <section className="story section-pad" id="story"><div className="story-visual reveal"><div className="story-circle"><span>THE ART OF</span><b>ME<br/>TIME</b><i>✦</i></div><div className="story-stamp">A LITTLE<br/>LOVE NOTE</div></div><div className="story-copy reveal"><span className="eyebrow">A NOTE FROM US</span><h2>Because you<br/>deserve a <em>moment.</em></h2><p>Shabana's Cosmetics is about making room for yourself in the middle of everything. A small ritual, a thoughtful treat, and a reminder that feeling good starts with taking a moment.</p><a className="text-link" href="#ritual">Discover the feeling <span>↗</span></a></div></section>

      <section className="ritual section-pad" id="ritual"><div className="ritual-inner reveal"><span className="eyebrow">SLOW DOWN. SOAK IT IN.</span><h2>Your time is<br/><em>your own.</em></h2><p>Make space for the little things that make you feel like you.</p><a className="light-btn" href="#collection">Find your ritual <ArrowUpRight size={17}/></a><span className="ritual-star star-one">✳</span><span className="ritual-star star-two">✧</span></div></section>

      <section className="newsletter section-pad"><div className="newsletter-copy"><span className="eyebrow">A LITTLE NOTE IN YOUR INBOX</span><h2>Stay in the <em>glow.</em></h2><p>Follow along for new drops, lovely updates and little reminders to take a moment.</p></div><a className="primary-btn" href={whatsapp} target="_blank" rel="noreferrer"><MessageCircle size={17}/> Say hello on WhatsApp <ArrowUpRight size={17}/></a></section>
    </main>
    <footer className="footer"><a className="brand footer-brand" href="#home"><span className="brand-mark">S</span><span>SHABANA'S<small>COSMETICS</small></span></a><p>Beauty in every detail. Made with love.</p><div><a href="#collection">Shop</a><a href="#story">Our Story</a><a href={whatsapp} target="_blank" rel="noreferrer">Contact</a></div><small>© {new Date().getFullYear()} Shabana's Cosmetics. All rights reserved.</small></footer>

    <AnimatePresence>{toast && <motion.div className="toast" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: 20 }}><Check size={17}/>{toast}</motion.div>}</AnimatePresence>
    <AnimatePresence>{cartOpen && <><motion.div className="drawer-scrim" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={() => setCartOpen(false)}/><motion.aside className="cart-drawer" initial={{ x: '100%' }} animate={{ x: 0 }} exit={{ x: '100%' }}><div className="drawer-head"><div><span className="eyebrow">YOUR LITTLE TREATS</span><h3>Your bag <span>({count})</span></h3></div><button className="icon-btn" onClick={() => setCartOpen(false)}><X/></button></div>
      {cart.length === 0 ? <div className="empty-cart"><ShoppingBag size={35}/><h3>Your bag is waiting.</h3><p>Add something lovely to get started.</p><button className="primary-btn" onClick={() => setCartOpen(false)}>Explore collection</button></div> : <><div className="cart-items">{cart.map(item => <div className="cart-item" key={item.id}><div className={`cart-thumb visual-${item.tone}`}><WaxJar tone={item.tone} small/></div><div className="cart-item-info"><b>{item.name}</b><span>{money(item.price)}</span><div className="qty-control"><button onClick={() => changeQty(item.id, -1)}><Minus size={13}/></button><span>{item.qty}</span><button onClick={() => changeQty(item.id, 1)}><Plus size={13}/></button></div></div><button className="remove-item" onClick={() => setCart(old => old.filter(i => i.id !== item.id))}>Remove</button></div>)}</div><div className="cart-bottom"><div className="subtotal"><span>Subtotal</span><b>{money(total)}</b></div><p>Delivery charges can be confirmed when you place your order.</p><form onSubmit={checkout} className="checkout-form"><input required placeholder="Your name" value={orderName} onChange={e => setOrderName(e.target.value)}/><input required placeholder="WhatsApp phone number" value={orderPhone} onChange={e => setOrderPhone(e.target.value)}/><textarea required placeholder="Delivery address" value={orderAddress} onChange={e => setOrderAddress(e.target.value)}/><button className="primary-btn" type="submit">Order via WhatsApp <ArrowUpRight size={17}/></button></form></div></>}
    </motion.aside></>}</AnimatePresence>
  </div>;
}