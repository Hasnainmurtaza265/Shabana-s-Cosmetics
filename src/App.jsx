import { useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowRight, ArrowUpRight, Check, Menu, Minus, Plus, ShoppingBag, Sparkles, X } from 'lucide-react';
import './style.css';

const products = [
  { id: 1, name: 'Rose Velvet Wax', type: 'SIGNATURE WAX', price: 1299, shade: 'rose', note: 'A soft, elegant everyday favourite.', tag: 'BESTSELLER' },
  { id: 2, name: 'Berry Bloom Wax', type: 'FRUIT COLLECTION', price: 1199, shade: 'berry', note: 'A little bold, a little playful.', tag: 'CUSTOMER LOVE' },
  { id: 3, name: 'Vanilla Silk Wax', type: 'COMFORT COLLECTION', price: 1399, shade: 'vanilla', note: 'A warm and gentle-looking classic.', tag: 'JUST LOVELY' }
];
const money = value => 'Rs. ' + value.toLocaleString('en-PK');

function WaxJar({ shade = 'rose', label = 'SHABANA’S', compact = false }) {
  return <div className={'wax-jar jar-' + shade + (compact ? ' jar-compact' : '')} aria-label={label + ' wax jar'}>
    <div className="jar-lid"><i /></div>
    <div className="jar-glass">
      <div className="wax-top"><span /></div>
      <div className="jar-label"><small>SHABANA’S</small><b>{label === 'SHABANA’S' ? 'WAX STUDIO' : label}</b><i>THE LITTLE LUXURY</i></div>
      <div className="jar-shine" />
    </div>
    <div className="jar-shadow" />
  </div>;
}

export default function App() {
  const [active, setActive] = useState(0);
  const [cart, setCart] = useState([]);
  const [cartOpen, setCartOpen] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [toast, setToast] = useState('');
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [address, setAddress] = useState('');
  const selected = products[active];
  const count = cart.reduce((sum, item) => sum + item.qty, 0);
  const total = cart.reduce((sum, item) => sum + item.price * item.qty, 0);
  const orderLines = useMemo(() => cart.map(item => item.name + ' x ' + item.qty + ' — ' + money(item.price)).join('\n'), [cart]);

  function addToCart(product) {
    setCart(old => old.some(item => item.id === product.id)
      ? old.map(item => item.id === product.id ? { ...item, qty: item.qty + 1 } : item)
      : [...old, { ...product, qty: 1 }]);
    setToast(product.name + ' added to your bag');
    window.setTimeout(() => setToast(''), 2000);
  }
  function updateQty(id, amount) {
    setCart(old => old.map(item => item.id === id ? { ...item, qty: Math.max(1, item.qty + amount) } : item));
  }
  function checkout(event) {
    event.preventDefault();
    const message = `Hello Shabana's Cosmetics!\nName: ${name}\nPhone: ${phone}\nAddress: ${address}\n\nMy order:\n${orderLines}\n\nTotal: ${money(total)}`;
    window.open('https://wa.me/?text=' + encodeURIComponent(message), '_blank', 'noopener,noreferrer');
  }

  return <div className="shop">
    <div className="announcement"><span>✦</span> A LITTLE LUXURY IN EVERY JAR <span>✦</span> MADE WITH LOVE <span className="announcement-right">WELCOME TO SHABANA’S WAX STUDIO</span></div>
    <header className="site-header">
      <button className="mobile-toggle" onClick={() => setMenuOpen(!menuOpen)} aria-label="Toggle navigation">{menuOpen ? <X /> : <Menu />}</button>
      <a href="#home" className="wordmark"><span className="wordmark-symbol">S</span><span>SHABANA’S<small>W A X &nbsp; S T U D I O</small></span></a>
      <nav className={menuOpen ? 'main-nav nav-visible' : 'main-nav'}>
        <a href="#home" onClick={() => setMenuOpen(false)}>HOME</a>
        <a href="#collection" onClick={() => setMenuOpen(false)}>THE COLLECTION</a>
        <a href="#find" onClick={() => setMenuOpen(false)}>FIND YOUR WAX</a>
        <a href="#story" onClick={() => setMenuOpen(false)}>OUR STORY</a>
      </nav>
      <button className="bag-trigger" onClick={() => setCartOpen(true)}><ShoppingBag size={17}/><span>YOUR BAG</span><b>{count}</b></button>
    </header>

    <main>
      <section className="hero" id="home">
        <div className="hero-copy">
          <div className="overline"><span /> THE WAX EDIT · VOL. 01</div>
          <h1>Make room<br/>for a little <em>lovely.</em></h1>
          <p>Thoughtfully picked wax favourites, made to bring a little joy to your everyday ritual.</p>
          <div className="hero-ctas"><a className="button-dark" href="#collection">EXPLORE THE COLLECTION <ArrowUpRight size={16}/></a><a className="under-link" href="#story">GET TO KNOW US <ArrowRight size={14}/></a></div>
          <div className="hero-footnote"><span>01 — 03</span><i /> A MORE LOVELY KIND OF EVERYDAY</div>
        </div>
        <div className="hero-visual">
          <div className="hero-photo-placeholder">
            <div className="sun-disc" />
            <div className="hero-orbit orbit-one" /><div className="hero-orbit orbit-two" />
            <div className="hero-product"><WaxJar shade="rose" label="ROSE VELVET"/></div>
            <div className="hero-sticker"><span>THE</span><b>WAX<br/>EDIT</b><i>✳</i></div>
            <div className="hero-caption"><span>SHABANA’S</span><b>THE SIGNATURE JAR</b></div>
            <div className="hero-vertical">A LITTLE LUXURY · MADE WITH LOVE</div>
          </div>
          <div className="hero-side-index">EST.<br/>WITH<br/>LOVE</div>
        </div>
        <div className="hero-bottom-line"><span>SCROLL TO DISCOVER</span><span>✳</span><span>MADE FOR YOUR LITTLE MOMENTS</span></div>
      </section>

      <section className="ticker"><div>THE WAX EDIT <b>✳</b> A LITTLE JAR OF JOY <b>✳</b> YOUR RITUAL, YOUR WAY <b>✳</b> THE WAX EDIT <b>✳</b> A LITTLE JAR OF JOY <b>✳</b></div></section>

      <section className="collection section-wrap" id="collection">
        <div className="section-intro"><div><div className="overline"><span/> THE GOOD STUFF</div><h2>Meet the <em>collection.</em></h2></div><p>Small-batch favourites, each with its own little personality. Find the one that feels like you.</p></div>
        <div className="product-grid">{products.map((product, index) => <motion.article className="product-card" key={product.id} initial={{ opacity: 0, y: 22 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: .2 }} transition={{ delay: index * .1 }}>
          <button className={'product-image product-' + product.shade} onClick={() => { setActive(index); document.getElementById('find')?.scrollIntoView({ behavior: 'smooth' }); }} aria-label={'Explore ' + product.name}>
            <span className="product-tag">{product.tag}</span><span className="product-index">0{index + 1}</span><div className="product-halo"/><WaxJar shade={product.shade} label={product.name.replace(' Wax','').toUpperCase()} /><span className="quick-view">QUICK VIEW <ArrowUpRight size={13}/></span>
          </button>
          <div className="product-meta"><div><small>{product.type}</small><h3>{product.name}</h3><p>{product.note}</p></div><b>{money(product.price)}</b></div>
          <button className="add-button" onClick={() => addToCart(product)}>ADD TO BAG <Plus size={15}/></button>
        </motion.article>)}</div>
        <div className="collection-note"><span>THE SHABANA’S SELECTION</span><span>THREE LITTLE FAVOURITES <i>✳</i></span></div>
      </section>

      <section className="find-section" id="find">
        <div className="find-heading"><div className="overline"><span/> A JAR WITH YOUR NAME ON IT</div><h2>So, what’s your <em>kind of lovely?</em></h2><p>Pick a favourite. Take a closer look. Your next little ritual starts here.</p></div>
        <div className="finder">
          <div className="finder-list">{products.map((product, index) => <button key={product.id} onClick={() => setActive(index)} className={active === index ? 'finder-option selected' : 'finder-option'}><span>0{index + 1}</span><b>{product.name}</b><ArrowRight size={17}/></button>)}</div>
          <div className={'finder-stage stage-' + selected.shade}><div className="stage-circle"/><div className="stage-jar"><WaxJar shade={selected.shade} label={selected.name.replace(' Wax','').toUpperCase()}/></div><span className="stage-stamp">THE WAX<br/>STUDIO ✳</span><small>01 / 03 · THE SHABANA’S EDIT</small></div>
          <div className="finder-info"><small>YOUR PICK</small><h3>{selected.name}</h3><p>{selected.note} A lovely addition to your wax collection.</p><div className="finder-price">{money(selected.price)}</div><button className="button-gold" onClick={() => addToCart(selected)}>MAKE IT YOURS <ArrowUpRight size={16}/></button><span className="finder-foot">PICKED WITH A LITTLE EXTRA LOVE ✳</span></div>
        </div>
      </section>

      <section className="story-section" id="story"><div className="story-art"><div className="story-card"><small>A LITTLE NOTE FROM US</small><b>LOVE THE<br/>LITTLE<br/><em>THINGS.</em></b><span>SHABANA’S WAX STUDIO · EST. WITH LOVE</span></div><div className="story-spark">✳</div></div><div className="story-copy"><div className="overline"><span/> OUR LITTLE STORY</div><h2>It’s not just a jar.<br/>It’s a <em>little moment.</em></h2><p>At Shabana’s, we believe the little things deserve a little love. We’re building a wax collection that feels special, looks beautiful and makes your everyday moments feel a bit more yours.</p><a href="#collection" className="under-link">A LOOK AT THE COLLECTION <ArrowRight size={14}/></a></div></section>

      <section className="closing"><div className="closing-star">✳</div><div className="overline"><span/> YOUR LITTLE RITUAL AWAITS</div><h2>Keep a little<br/><em>lovely close.</em></h2><a className="button-light" href="#collection">SHOP THE WAX EDIT <ArrowUpRight size={16}/></a></section>
    </main>

    <footer className="footer"><a href="#home" className="wordmark"><span className="wordmark-symbol">S</span><span>SHABANA’S<small>W A X &nbsp; S T U D I O</small></span></a><p>A little luxury in every jar.</p><div className="footer-links"><a href="#collection">COLLECTION</a><a href="#story">OUR STORY</a><a href="https://wa.me/" target="_blank" rel="noreferrer">CONTACT</a></div><small>© {new Date().getFullYear()} SHABANA’S WAX STUDIO. MADE WITH LOVE.</small></footer>
    <AnimatePresence>{toast && <motion.div className="toast" initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: 12 }}><Check size={16}/>{toast}</motion.div>}</AnimatePresence>
    <AnimatePresence>{cartOpen && <><motion.button className="cart-backdrop" aria-label="Close bag" onClick={() => setCartOpen(false)} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}/><motion.aside className="cart-panel" initial={{ x: '100%' }} animate={{ x: 0 }} exit={{ x: '100%' }}><div className="cart-head"><div><small>YOUR LITTLE TREATS</small><h3>Your bag <i>({count})</i></h3></div><button onClick={() => setCartOpen(false)} aria-label="Close bag"><X/></button></div>
      {cart.length === 0 ? <div className="empty-bag"><ShoppingBag size={34}/><h3>Your bag is taking a nap.</h3><p>Pick a little lovely to get started.</p><button className="button-dark" onClick={() => setCartOpen(false)}>EXPLORE THE COLLECTION</button></div> : <><div className="cart-lines">{cart.map(item => <div className="cart-line" key={item.id}><div className="cart-mini"><WaxJar shade={item.shade} label="SHABANA’S" compact/></div><div className="cart-line-info"><b>{item.name}</b><span>{money(item.price)}</span><div className="quantity"><button onClick={() => updateQty(item.id, -1)}><Minus size={12}/></button><i>{item.qty}</i><button onClick={() => updateQty(item.id, 1)}><Plus size={12}/></button></div></div><button className="remove-line" onClick={() => setCart(old => old.filter(row => row.id !== item.id))}>REMOVE</button></div>)}</div><div className="cart-checkout"><div className="cart-total"><span>SUBTOTAL</span><b>{money(total)}</b></div><p>Delivery charges will be confirmed with your order.</p><form onSubmit={checkout}><input required placeholder="Your name" value={name} onChange={e => setName(e.target.value)}/><input required placeholder="WhatsApp phone number" value={phone} onChange={e => setPhone(e.target.value)}/><textarea required placeholder="Delivery address" value={address} onChange={e => setAddress(e.target.value)}/><button className="button-dark" type="submit">ORDER ON WHATSAPP <ArrowUpRight size={15}/></button></form></div></>}
    </motion.aside></>}</AnimatePresence>
  </div>;
}
