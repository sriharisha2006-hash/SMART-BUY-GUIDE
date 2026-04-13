import { html, useState, useEffect } from '../preact.js';

export function ProductCard({ product, navigate }) {
  const discount = Math.round(((product.mrp - product.price) / product.mrp) * 100);
  
  const [timeLeft, setTimeLeft] = useState('');

  useEffect(() => {
    if (!product.deal || !product.dealCreatedAt) return;

    const updateTimer = () => {
      const now = Date.now();
      const end = Number(product.dealCreatedAt) + (24 * 60 * 60 * 1000);
      const diff = end - now;

      if (diff <= 0) {
        setTimeLeft('Deal Ended');
        return;
      }

      const h = Math.floor(diff / (3600000));
      const m = Math.floor((diff % 3600000) / 60000);
      const s = Math.floor((diff % 60000) / 1000);

      setTimeLeft(`Ends in ${h}h ${m}m ${s}s`);
    };

    updateTimer();
    const timer = setInterval(updateTimer, 1000);
    return () => clearInterval(timer);
  }, [product.deal, product.dealCreatedAt]);
  
  return html`
    <div class="card" style="position: relative; cursor: pointer;" onClick=${() => navigate('/product/' + product.id)}>
      ${product.deal ? html`
        <span class="badge badge-deal" style="display: flex; align-items: center; gap: 0.5rem; background: #cc0c39; font-family: monospace; letter-spacing: 0.5px;">
           <i class="fa-solid fa-clock scale-up-down"></i> ${timeLeft || 'Limited Deal'}
        </span>
      ` : ''}
      ${!product.deal && product.tags && product.tags.length > 0 ? html`<span class="badge badge-tag" style="background-color: var(--primary-color)">${product.tags[0]}</span>` : ''}
      
      <div class="product-img-wrapper" style="background: white;">
        <img src=${product.image} alt=${product.title} />
      </div>
      
      <div class="flex flex-col gap-2" style="padding: 1.5rem; flex-grow: 1;">
        <p class="text-sm text-muted" style="text-transform: uppercase;">${product.category}</p>
        <h3 class="text-lg font-semibold" style="display: -webkit-box; -webkit-line-clamp: 2; -webkit-box-orient: vertical; overflow: hidden; text-overflow: ellipsis;">
          ${product.title}
        </h3>
        
        <div class="flex items-center gap-2">
          <div class="rating flex items-center gap-1">
            <i class="fa-solid fa-star"></i>
            <span class="font-bold text-main" style="color: var(--text-main);">${product.rating}</span>
          </div>
          <span class="text-sm text-muted">(${product.reviews.toLocaleString()} reviews)</span>
        </div>
        
        <div class="mt-auto pt-4 flex flex-col gap-1">
          <div class="flex items-center gap-2">
            <span class="text-2xl font-bold">₹${product.price.toLocaleString('en-IN')}</span>
            ${discount > 0 ? html`<span class="text-sm text-muted" style="text-decoration: line-through;">₹${product.mrp.toLocaleString('en-IN')}</span>` : ''}
          </div>
          ${discount > 0 ? html`<p class="text-sm" style="color: #cc0c39;">Save ${discount}%</p>` : ''}
        </div>
        
        <button class="btn btn-primary mt-4" style="width: 100%; border-radius: 8px;" onClick=${(e) => { e.stopPropagation(); window.open(product.affiliateUrl || 'https://amazon.in', '_blank'); }}>
          <i class="fa-solid fa-cart-shopping"></i> Check on Amazon
        </button>
      </div>
    </div>
  `;
}
