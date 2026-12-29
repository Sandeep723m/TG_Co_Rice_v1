import { useState, type ReactNode } from "react";
import { Link } from "@tanstack/react-router";
import { ArrowLeft, ArrowRight, Check, ChevronRight, PackageCheck, ShoppingBag, Truck } from "lucide-react";
import riceFarmerLogo from "../assets/Curved Rice Stalk Silhouette.png";
import regularBag from "../assets/packaging/regular.png";
import { BAG_SIZES, bagSlug, type BagSize } from "../lib/catalog";
import { PRODUCTS, getProduct, type Product } from "../lib/products";
import { cart, useCart } from "../lib/cart";
import { formatMoney, priceOrder, SUBSCRIBE_DISCOUNT, unitPrice, type CartLine } from "../lib/pricing";
import type { OrderView } from "../lib/order-types";

export function StoreNav({ hideShop = false }: { hideShop?: boolean }) {
  const { count } = useCart();
  return <header className="store-nav"><Link to="/version-2" className="store-wordmark" aria-label="TG.CO Finest Rice home"><img src={riceFarmerLogo} alt="TG.CO Finest Rice" /></Link><nav>{!hideShop && <Link to="/" hash="products">Shop</Link>}<Link to="/track-order" className="store-track-link">Track order</Link><Link to="/checkout" className="store-bag"><ShoppingBag size={17} /> Bag <span>{count}</span></Link></nav></header>;
}

export function StoreFrame({ children, hideShop = false, homepageFooter = false, pageClassName = "" }: { children: ReactNode; hideShop?: boolean; homepageFooter?: boolean; pageClassName?: string }) {
  return <div className={`store-page${homepageFooter ? " tracking-page" : ""}${pageClassName ? ` ${pageClassName}` : ""}`}><StoreNav hideShop={hideShop} />{children}{homepageFooter ? <RiceHomeFooter /> : <footer className="store-footer"><Link to="/version-2" className="store-footer-logo" aria-label="TG.CO Finest Rice home"><img src={riceFarmerLogo} alt="TG.CO Finest Rice" /></Link><span>From Telangana, with care.</span></footer>}</div>;
}

export const RICE_FOOTER_LINKS = {
  Explore: [
    { href: "#introduction", label: "Our Story" },
    { href: "#ingredients", label: "What Makes Our Rice Special" },
    { href: "#benefits", label: "Why TG.CO" },
    { href: "#timeline", label: "From Paddy Field to Rice Bag" },
  ],
  Shop: [
    { href: "#products", label: "Rice Varieties" },
    { href: "#buy-product", label: "Featured Rice" },
    { href: "/checkout", label: "View Your Bag" },
  ],
  Support: [
    { href: "#faq", label: "FAQs" },
    { href: "/track-order", label: "Track Order" },
    { href: "/terms-conditions#shipping-and-delivery", label: "Shipping & Delivery" },
    { href: "mailto:hello@tgcofinest.com", label: "Contact Us" },
  ],
  Legal: [
    { href: "/privacy-policy", label: "Privacy Policy" },
    { href: "/terms-conditions", label: "Terms & Conditions" },
    { href: "/refund-policy", label: "Returns & Refunds" },
  ],
};

function RiceHomeFooter() {
  return <footer className="rice-home-footer">
    <div className="rice-footer-top">
      <div className="rice-footer-brand"><Link to="/version-2" aria-label="TG.CO Finest Rice home"><img src={riceFarmerLogo} alt="TG.CO Finest Rice" /></Link><p>From Telangana’s fields to tables everywhere.</p></div>
      <Link className="rice-footer-product" to="/" hash="products"><span className="rice-footer-product-mark"><img src={regularBag} alt="" /></span><span><strong>TG.CO Finest Rice</strong><small>Explore our rice</small></span><b aria-hidden="true">›</b></Link>
      <div className="rice-footer-trust"><span>Trusted By</span><div><img src="/site-assets/3e86127cbfae5eee.avif" alt="Trusted brand" /><img src="/site-assets/2be8954f60e86e37.avif" alt="Quality mark" /><img src="/site-assets/c3fc84c02217b695.avif" alt="Certification mark" /></div></div>
    </div>
    <div className="rice-footer-bottom">
      <div className="rice-footer-legal"><p>Rice varieties, availability and delivery options vary by location. See product details and policies before ordering.</p><span>© 2026 TG.CO Finest Rice. All rights reserved.</span><a className="oi-web-anatomy-link" href="https://webanatomy.in/" target="_blank" rel="noopener noreferrer">Designed &amp; Developed by Web Anatomy</a></div>
      <nav className="rice-footer-links" aria-label="Footer">
        {Object.entries(RICE_FOOTER_LINKS).map(([heading, links]) => (
          <div key={heading}>
            <span>{heading}</span>
            {links.map(({ href, label }) => (
              <a key={href} href={href.startsWith("#") ? `/${href}` : href}>{label}</a>
            ))}
          </div>
        ))}
      </nav>
    </div>
  </footer>;
}

export function BagSizes({ weight, onChange, name }: {
  weight: BagSize;
  onChange: (next: BagSize) => void;
  name: string;
}) {
  return (
    <div className="rice-sizes" role="group" aria-label={name + " bag size"}>
      {BAG_SIZES.map((size) => (
        <button key={size} type="button" aria-pressed={weight === size} onClick={() => onChange(size)}>
          {size} kg
        </button>
      ))}
    </div>
  );
}

function ProductCard({ product: initial }: { product: Product }) {
  const [weight, setWeight] = useState<BagSize>(initial.weight);
  const [added, setAdded] = useState(false);
  const product = getProduct(bagSlug(initial.variety, weight))!;
  return (
    <article className="product-card">
      <Link to="/products/$slug" params={{ slug: product.slug }} className="product-card-image" style={{ backgroundColor: product.imageBackground }}>
        <img src={product.image} alt={product.name} loading="lazy" />
      </Link>
      <div className="product-card-copy">
        <div>
          <span className="product-flavor">{product.flavor}</span>
          <h3 className="product-card-title framer-text framer-styles-preset-1wglooe">
            <Link to="/products/$slug" params={{ slug: product.slug }}>{product.varietyName}</Link>
          </h3>
          <p>{product.tagline}</p>
        </div>
        <BagSizes name={product.varietyName} weight={weight} onChange={(next) => { setWeight(next); setAdded(false); }} />
        <div className="product-card-bottom">
          <div className="product-card-price" aria-live="polite">
            <strong>{formatMoney(product.priceCents)}</strong><small>per {weight} kg bag</small>
          </div>
          <button className="store-icon-button" aria-label={"Add " + product.name + " to bag"} onClick={() => {
            cart.add(product.slug, "one-time");
            setAdded(true);
            window.setTimeout(() => setAdded(false), 1600);
          }}>
            {added ? <Check size={18} /> : <ShoppingBag size={18} />}
          </button>
        </div>
      </div>
    </article>
  );
}

export function ProductShelf() {
  return <section className="oi-products" id="products"><div className="oi-products-inner"><div className="oi-products-heading"><h2>Our Rice Varieties</h2><Link className="store-view-bag" to="/checkout">View Your Bag <ArrowRight size={16} /></Link></div><div className="product-grid">{PRODUCTS.filter((product) => product.weight === 5).map((product) => <ProductCard key={product.slug} product={product} />)}</div></div></section>;
}

export function ProductDetail({ slug }: { slug: string }) {
  const [selection, setSelection] = useState(slug);
  const product = getProduct(selection);
  const [plan, setPlan] = useState<"one-time" | "subscribe">("subscribe");
  const [added, setAdded] = useState(false);
  if (!product) return <StoreFrame><main className="store-main store-narrow"><h1>We couldn’t find that product.</h1><Link className="store-primary" to="/">Browse products</Link></main></StoreFrame>;
  return <StoreFrame><main className="store-main"><Link className="store-back" to="/"><ArrowLeft size={16} /> All products</Link><div className="detail-layout"><div className="detail-image" style={{ backgroundColor: product.imageBackground }}><img src={product.image} alt={product.name} /></div><div className="detail-copy"><span className="store-eyebrow">{product.flavor}</span><h1>{product.name}</h1><p className="detail-tagline">{product.tagline}</p><p className="detail-description">{product.description}</p><ul className="benefit-list">{product.benefits.map((benefit) => <li key={benefit}><Check size={17} />{benefit}</li>)}</ul><BagSizes name={product.varietyName} weight={product.weight} onChange={(next) => { setSelection(bagSlug(product.variety, next)); setAdded(false); }} /><div className="plan-options"><button className={plan === "subscribe" ? "plan-option selected" : "plan-option"} onClick={() => setPlan("subscribe")}><span><b>Subscribe & save {SUBSCRIBE_DISCOUNT * 100}%</b><small>28-day plan</small></span><strong>{formatMoney(unitPrice(product.priceCents, "subscribe"))}</strong></button><button className={plan === "one-time" ? "plan-option selected" : "plan-option"} onClick={() => setPlan("one-time")}><span><b>One-time purchase</b><small>{product.weight} kg bag</small></span><strong>{formatMoney(product.priceCents)}</strong></button></div><button className="store-primary store-wide" onClick={() => { cart.add(product.slug, plan); setAdded(true); }}>{added ? <><Check size={18} /> Added to your bag</> : <>Add to bag <ArrowRight size={18} /></>}</button><div className="detail-meta"><span><Truck size={16} /> Free shipping</span><span><PackageCheck size={16} /> Secure checkout</span></div></div></div><section className="detail-more"><span className="store-eyebrow">The good stuff</span><h2>Made for your everyday.</h2><p>{product.howToUse}</p><div className="ingredient-list">{product.ingredients.map((item) => <div key={item.name}><span>{item.name}</span><strong>{item.amount}</strong></div>)}</div></section></main></StoreFrame>;
}

export function OrderSummary({ lines, promo, onPromo, setPromo }: { lines: CartLine[]; promo: string; onPromo?: (v: string) => void; setPromo?: (v: string) => void }) {
  const order = priceOrder(lines, promo);
  return <aside className="order-summary"><h2>Your order <span>{order.lines.reduce((n, l) => n + l.qty, 0)} items</span></h2><div className="summary-lines">{order.lines.map((line) => { const product = getProduct(line.slug); return <div className="summary-line" key={`${line.slug}-${line.plan}`}><img src={product?.image} alt="" /><div><strong>{line.name}</strong><span>{line.plan === "subscribe" ? "Subscribe & save" : "One-time"} · Qty {line.qty}</span><button onClick={() => cart.remove(line.slug, line.plan)}>Remove</button></div><b>{formatMoney(line.lineCents)}</b></div>; })}</div>{setPromo && <div className="promo-field"><label htmlFor="promo">Discount code</label><div><input id="promo" value={promo} onChange={(e) => setPromo(e.target.value)} placeholder="OneThing" /><button type="button" onClick={() => onPromo?.(promo)}>Apply</button></div>{order.promoError && <small className="form-error">{order.promoError}</small>}{order.promoApplied && <small className="promo-success">OneThing discount applied</small>}</div>}<div className="summary-totals"><div><span>Subtotal</span><b>{formatMoney(order.subtotalCents)}</b></div>{order.subscribeSavingsCents > 0 && <div><span>Subscription savings</span><b>−{formatMoney(order.subscribeSavingsCents)}</b></div>}{order.discountCents > 0 && <div><span>Discount</span><b>−{formatMoney(order.discountCents)}</b></div>}<div><span>Shipping</span><b>{order.shippingCents === 0 ? "Free" : formatMoney(order.shippingCents)}</b></div><div className="summary-total"><span>Total</span><b>{formatMoney(order.totalCents)}</b></div></div></aside>;
}

export function EmptyCart() { return <div className="empty-cart"><div className="empty-cart-icon"><ShoppingBag size={26} /></div><h2>Your bag is taking a little break.</h2><p>Choose a rice variety and bag size for your kitchen.</p><Link className="store-primary" to="/" hash="products">Explore the products <ArrowRight size={16} /></Link></div>; }

export function OrderProgress({ order }: { order: OrderView }) {
  const steps = ["confirmed", "packed", "shipped", "out_for_delivery", "delivered"];
  const labels = ["Order confirmed", "Packed", "On the way", "Out for delivery", "Delivered"];
  const active = Math.max(0, steps.indexOf(order.status));
  return <section className="tracking-card"><div className="tracking-top"><div><span className="store-eyebrow">Order {order.orderCode}</span><h2>{labels[active] ?? "Order confirmed"}</h2></div><span className="tracking-status"><span />{labels[active] ?? order.status}</span></div><p>Thanks, {order.fullName.split(" ")[0]}. Your order is in good hands.</p><div className="tracking-steps">{steps.map((step, i) => <div className={`tracking-step ${i <= active ? "complete" : ""}`} key={step}><span className="tracking-dot">{i < active ? <Check size={14} /> : i + 1}</span><small>{labels[i]}</small></div>)}</div><div className="tracking-items">{order.items.map((item) => <div key={`${item.slug}-${item.plan}`}><span>{item.name} <small>× {item.qty}</small></span><strong>{formatMoney(item.lineCents)}</strong></div>)}</div><div className="tracking-total"><span>Total paid</span><strong>{formatMoney(order.totalCents)}</strong></div></section>;
}

export function StoreCrumb() { return <div className="store-crumb"><Link to="/">Home</Link><ChevronRight size={14} /><span>OneThing</span></div>; }

