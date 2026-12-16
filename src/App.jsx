import { useMemo, useState } from 'react';
import { LayoutDashboard, Package, Users, Truck, Receipt, FileText, ScanBarcode, Search, Plus, Menu, IndianRupee, AlertTriangle, Boxes, X, ArrowDownToLine, ArrowUpFromLine } from 'lucide-react';

const seed = [
  { id: 'PRD-001', name: 'Premium Basmati Rice', category: 'Groceries', stock: 42, price: 1250 },
  { id: 'PRD-002', name: 'Coconut Oil 1L', category: 'Groceries', stock: 8, price: 210 },
  { id: 'PRD-003', name: 'Tea Powder 500g', category: 'Beverages', stock: 24, price: 185 },
  { id: 'PRD-004', name: 'Bath Soap Pack', category: 'Personal Care', stock: 5, price: 145 }
];
const nav = [['Overview', LayoutDashboard], ['Products', Package], ['Stock In', ArrowDownToLine], ['Stock Out', ArrowUpFromLine], ['Customers', Users], ['Suppliers', Truck], ['Expenses', Receipt], ['Reports', FileText], ['Barcode Scanner', ScanBarcode]];
const money = n => new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR', maximumFractionDigits: 2 }).format(n);

export default function App() {
  const [active, setActive] = useState('Overview');
  const [products, setProducts] = useState(seed);
  const [search, setSearch] = useState('');
  const [showAdd, setShowAdd] = useState(false);
  const [name, setName] = useState('');
  const [stock, setStock] = useState('0');
  const [price, setPrice] = useState('');
  const [mobileNav, setMobileNav] = useState(false);
  const filtered = useMemo(() => products.filter(p => (p.name + p.category + p.id).toLowerCase().includes(search.toLowerCase())), [products, search]);
  const units = products.reduce((s, p) => s + p.stock, 0);
  const value = products.reduce((s, p) => s + p.stock * p.price, 0);
  const low = products.filter(p => p.stock <= 10).length;

  function addProduct(e) {
    e.preventDefault();
    if (!name.trim()) return;
    setProducts(old => [...old, { id: 'PRD-' + String(Date.now()).slice(-6), name: name.trim(), category: 'General', stock: Math.max(0, Number(stock)), price: Math.max(0, Number(price)) }]);
    setName(''); setStock('0'); setPrice(''); setShowAdd(false);
  }

  return <div className="shell">
    <aside className={mobileNav ? 'sidebar open' : 'sidebar'}>
      <div className="brand"><span className="brand-mark">T</span><span><b>ThaalOne</b><small>INVENTORY CLOUD</small></span><button className="icon close" onClick={() => setMobileNav(false)}><X size={18}/></button></div>
      <div className="workspace"><i/> <span><b>My Business</b><small>Starter workspace</small></span></div>
      <p className="nav-label">WORKSPACE</p>
      <nav>{nav.map(([label, Icon]) => <button key={label} className={active === label ? 'nav-item selected' : 'nav-item'} onClick={() => { setActive(label); setMobileNav(false); }}><Icon size={18}/>{label}{label === 'Products' && <em>{products.length}</em>}</button>)}</nav>
      <div className="side-bottom"><span className="sync-dot"/> Cloud sync setup pending<div className="profile"><span className="avatar">T</span><span><b>Business Admin</b><small>Owner account</small></span></div></div>
    </aside>
    <main>
      <header className="topbar"><button className="icon menu" onClick={() => setMobileNav(true)}><Menu/></button><span className="crumb">Workspace / <b>{active}</b></span><span className="online">● Online-ready</span><span className="avatar">T</span></header>
      <section className="content">
        <div className="welcome"><div><p className="eyebrow">THAALONE BUSINESS OVERVIEW</p><h1>{active === 'Overview' ? 'Good morning 👋' : active}</h1><p className="muted">Here’s what’s happening with your inventory today.</p></div><button className="primary" onClick={() => setShowAdd(true)}><Plus size={17}/> Add product</button></div>
        <div className="metrics">
          <Metric icon={Boxes} label="Total products" value={products.length} note="In your catalogue"/>
          <Metric icon={Package} label="Units in stock" value={units} note="Across all products"/>
          <Metric icon={IndianRupee} label="Stock value" value={money(value)} note="At listed unit prices"/>
          <Metric icon={AlertTriangle} label="Low stock items" value={low} note="10 units or fewer"/>
        </div>
        <div className="columns">
          <section className="panel"><div className="panel-head"><div><h2>Product inventory</h2><p className="muted">Manage products and monitor stock levels.</p></div><button className="link" onClick={() => setActive('Products')}>View all</button></div>
            <div className="tools"><label className="search"><Search size={16}/><input value={search} onChange={e => setSearch(e.target.value)} placeholder="Search products..."/></label></div>
            <div className="table-scroll"><table><thead><tr><th>PRODUCT</th><th>SKU</th><th>STOCK</th><th>UNIT PRICE</th><th>STATUS</th></tr></thead><tbody>{filtered.map(p => <tr key={p.id}><td><b>{p.name}</b><small>{p.category}</small></td><td>{p.id}</td><td>{p.stock} units</td><td>{money(p.price)}</td><td><span className={p.stock <= 10 ? 'status low' : 'status good'}>{p.stock <= 10 ? 'Low stock' : 'In stock'}</span></td></tr>)}</tbody></table>{!filtered.length && <p className="empty">No matching products.</p>}</div>
          </section>
          <section className="panel quick"><h2>Quick actions</h2><p className="muted">Common inventory tasks.</p>{[['Add a product', Plus, () => setShowAdd(true)], ['Record stock in', ArrowDownToLine, () => setActive('Stock In')], ['Record stock out', ArrowUpFromLine, () => setActive('Stock Out')], ['Scan a barcode', ScanBarcode, () => setActive('Barcode Scanner')]].map(([label, Icon, action]) => <button className="quick-action" key={label} onClick={action}><Icon size={17}/>{label}<span>→</span></button>)}</section>
        </div>
        <footer>© {new Date().getFullYear()} ThaalOne <span>Inventory management · INR ₹</span></footer>
      </section>
    </main>
    {showAdd && <div className="backdrop" onClick={() => setShowAdd(false)}><form className="modal" onSubmit={addProduct} onClick={e => e.stopPropagation()}><div className="modal-head"><div><h2>Add product</h2><p className="muted">Add an item to your inventory.</p></div><button type="button" className="icon" onClick={() => setShowAdd(false)}><X/></button></div><label>Product name<input required value={name} onChange={e => setName(e.target.value)} placeholder="e.g. Wheat flour 1kg"/></label><div className="form-row"><label>Opening stock<input type="number" min="0" value={stock} onChange={e => setStock(e.target.value)}/></label><label>Unit price (₹)<input type="number" min="0" step="0.01" value={price} onChange={e => setPrice(e.target.value)} placeholder="0.00"/></label></div><div className="modal-actions"><button type="button" className="secondary" onClick={() => setShowAdd(false)}>Cancel</button><button className="primary">Save product</button></div></form></div>}
  </div>;
}
function Metric({ icon: Icon, label, value, note }) { return <div className="metric"><span className="metric-icon"><Icon size={19}/></span><p>{label}</p><strong>{value}</strong><small>{note}</small></div>; }