import { html, useState } from '../preact.js';
import { getProductById } from '../data/products.js';
import { ProductCard } from '../components/ProductCard.js';

export function ProductDetail({ currentPath, navigate }) {
  const [activeTab, setActiveTab] = useState('description');
  
  // Extract ID from path like /product/1
  const id = currentPath.split('/')[2];
  const product = getProductById(id);

  const images = product && product.images && product.images.length > 0 ? product.images : (product ? [product.image] : []);
  const [activeImage, setActiveImage] = useState(product ? product.image : '');

  if (!product) {
    return html`
      <div class="container text-center mt-12 mb-12">
        <h2 class="text-3xl text-primary font-bold">Product not found</h2>
        <button class="btn btn-primary mt-6" onClick=${() => navigate('/products')}>Back to Products</button>
      </div>
    `;
  }

  const discount = Math.round(((product.mrp - product.price) / product.mrp) * 100);

  return html`
    <main class="container mt-8 mb-12">
      <!-- Breadcrumb -->
      <nav class="text-sm text-muted mb-6 flex gap-2">
        <a href="#/" onClick=${(e) => { e.preventDefault(); navigate('/'); }}>Home</a> 
        <span><i class="fa-solid fa-chevron-right text-xs"></i></span>
        <a href="#/products" onClick=${(e) => { e.preventDefault(); navigate('/products'); }}>${product.category}</a>
        <span><i class="fa-solid fa-chevron-right text-xs"></i></span>
        <span style="color: var(--text-main); font-weight: 500;">${product.title}</span>
      </nav>

      <!-- Main Product Area -->
      <div class="grid grid-cols-1 grid-cols-2 gap-8 mb-12" style="align-items: start;">
        
        <!-- Image Gallery -->
        <div class="flex flex-col gap-4 product-gallery-container">
          <div class="card" style="padding: 2rem; background: white; border: 1px solid var(--border-color); display: flex; align-items: center; justify-content: center;">
            ${product.deal ? html`<span class="badge badge-deal" style="z-index: 10;">Today's Deal</span>` : ''}
            <img src=${activeImage} alt=${product.title} style="max-height: 400px; object-fit: contain; width: 100%; transition: transform 0.3s ease;" />
          </div>
          
          <!-- Thumbnails -->
          ${images.length > 1 ? html`
            <div class="flex gap-3 justify-center">
              ${images.map(img => html`
                <div 
                  class="card" 
                  style="width: 70px; height: 70px; padding: 0.5rem; cursor: pointer; border: 2px solid ${activeImage === img ? 'var(--primary-color)' : 'var(--border-color)'}; background: white;"
                  onClick=${() => setActiveImage(img)}
                >
                  <img src=${img} style="width: 100%; height: 100%; object-fit: contain;" />
                </div>
              `)}
            </div>
          ` : ''}
        </div>

        <!-- Product Info -->
        <div class="flex flex-col gap-4">
          <div class="flex flex-wrap gap-2 mb-2">
            ${product.tags && product.tags.map(tag => html`<span class="badge" style="position: static; font-size: 0.8rem; border-radius: 4px; border: 1px solid var(--primary-color); color: var(--primary-color); padding: 0.25rem 0.5rem; display: inline-block;">${tag}</span>`)}
          </div>
          
          <h1 class="text-3xl font-bold" style="line-height: 1.3;">${product.title}</h1>
          
          <div class="flex items-center gap-4 text-sm mt-2 mb-2 pb-4" style="border-bottom: 1px solid var(--border-color);">
            <div class="rating flex items-center gap-1">
              ${Array.from({length: 5}).map((_, i) => html`
                <i class="fa-solid fa-star ${i < Math.floor(product.rating) ? '' : (i < product.rating ? 'fa-star-half-stroke' : 'fa-star text-muted')}" style="color: var(--secondary-color);"></i>
              `)}
              <span class="font-bold text-main ml-1" style="color: var(--text-main);">${product.rating}</span>
            </div>
            <a href="#reviews" class="text-primary hover:underline">${product.reviews.toLocaleString()} ratings</a>
          </div>

          <!-- Pricing Block -->
          <div class="flex flex-col gap-1 mt-2">
            ${discount > 0 ? html`<div class="flex items-center gap-2"><span class="text-2xl" style="color: #cc0c39; font-weight: 300;">-${discount}%</span> <span class="text-4xl font-bold" style="color: #b12704;">₹${product.price.toLocaleString('en-IN')}</span></div>` 
            : html`<div class="text-4xl font-bold">₹${product.price.toLocaleString('en-IN')}</div>`}
            
            <p class="text-muted mt-1 text-sm">
              M.R.P.: <span style="text-decoration: line-through;">₹${product.mrp.toLocaleString('en-IN')}</span>
            </p>
            <p class="text-sm font-semibold mt-2 text-primary" style="color: #007600;">In stock</p>
          </div>

          <div class="mt-4 mb-4 flex gap-4">
            <button class="btn btn-primary" style="flex-grow: 1; border-radius: var(--border-radius-full); padding: 1rem; font-size: 1.1rem; box-shadow: 0 4px 15px rgba(255,153,0,0.3);" onClick=${() => window.open(product.affiliateUrl || 'https://amazon.in', '_blank')}>
              Buy Now on Amazon
            </button>
            <button class="btn btn-outline" style="border-radius: var(--border-radius-full); width: 54px; height: 54px; padding: 0; display: flex; align-items: center; justify-content: center;" title="Save to Wishlist">
              <i class="fa-regular fa-heart text-xl"></i>
            </button>
          </div>

          <div class="card" style="padding: 1.5rem; background: var(--surface-color); border: 1px solid #e7e7e7; margin-top: 1rem;">
            <ul class="text-sm flex flex-col gap-3 font-medium">
              <li class="flex items-center gap-3"><i class="fa-solid fa-truck-fast text-primary text-lg"></i> Free Delivery supported by Amazon</li>
              <li class="flex items-center gap-3"><i class="fa-solid fa-rotate-left text-primary text-lg"></i> 7 Days Replacement Policy</li>
              <li class="flex items-center gap-3"><i class="fa-solid fa-shield text-primary text-lg"></i> 1 Year Warranty</li>
            </ul>
          </div>
        </div>
      </div>

      <!-- Detail Tabs Area -->
      <div class="mt-12">
        <div class="flex border-b mb-6" style="border-bottom: 2px solid var(--border-color); overflow-x: auto; gap: 2rem;">
          ${['description', 'specs', 'reviews'].map(tab => html`
            <button 
              class="font-semibold text-lg pb-3" 
              style="border-bottom: 3px solid ${activeTab === tab ? 'var(--primary-color)' : 'transparent'}; color: ${activeTab === tab ? 'var(--primary-color)' : 'var(--text-muted)'}; white-space: nowrap;"
              onClick=${() => setActiveTab(tab)}
            >
              ${tab.charAt(0).toUpperCase() + tab.slice(1)}
            </button>
          `)}
        </div>

        <div class="card" style="padding: 2.5rem; background: var(--surface-color);">
          ${activeTab === 'description' && html`
            <div>
              <h3 class="text-xl font-bold mb-4">Product Description</h3>
              <p class="text-lg leading-relaxed mb-8">${product.description} ${product.description} This product is designed to meet your everyday needs with premium build quality and advanced features. Built to last.</p>
              
              <div class="grid grid-cols-1 lg-grid-cols-2 gap-8 mt-6">
                <div class="card" style="background: rgba(0, 200, 83, 0.05); border: 1px solid rgba(0, 200, 83, 0.2); border-radius: 8px;">
                  <h4 class="font-bold flex items-center gap-2 p-4" style="color: #008a38; border-bottom: 1px solid rgba(0, 200, 83, 0.2); margin: 0;"><i class="fa-solid fa-circle-check"></i> Pros</h4>
                  <ul class="flex flex-col gap-2 p-4 text-sm font-medium">
                    ${product.pros?.map(pro => html`<li class="flex items-start gap-2"><i class="fa-solid fa-check text-green-600 mt-1" style="color: #008a38;"></i> ${pro}</li>`)}
                  </ul>
                </div>
                
                <div class="card" style="background: rgba(220, 53, 69, 0.05); border: 1px solid rgba(220, 53, 69, 0.2); border-radius: 8px;">
                  <h4 class="font-bold flex items-center gap-2 p-4" style="color: #dc3545; border-bottom: 1px solid rgba(220, 53, 69, 0.2); margin: 0;"><i class="fa-solid fa-circle-xmark"></i> Cons</h4>
                  <ul class="flex flex-col gap-2 p-4 text-sm font-medium">
                     ${product.cons?.map(con => html`<li class="flex items-start gap-2"><i class="fa-solid fa-xmark mt-1" style="color: #dc3545;"></i> ${con}</li>`)}
                  </ul>
                </div>
              </div>
            </div>
          `}

          ${activeTab === 'specs' && html`
            <div>
              <h3 class="text-xl font-bold mb-4">Technical Specifications</h3>
              <table style="width: 100%; border-collapse: collapse; text-align: left;" class="text-sm">
                <tbody>
                  ${[
                    {label: "Brand", val: "Generic (See Amazon)"},
                    {label: "Category", val: product.category},
                    {label: "Item Weight", val: "Lightweight"},
                    {label: "Dimensions", val: "Standard"},
                    {label: "Warranty", val: "1 Year Manufacturer"},
                    {label: "Color", val: "Varies (Check Product Page)"}
                  ].map((row, i) => html`
                    <tr style="background-color: ${i % 2 === 0 ? 'var(--background-color)' : 'var(--surface-color)'}; border-bottom: 1px solid var(--border-color);">
                      <th style="padding: 1rem; width: 30%; color: var(--text-muted); font-weight: 500;">${row.label}</th>
                      <td style="padding: 1rem; font-weight: 500;">${row.val}</td>
                    </tr>
                  `)}
                </tbody>
              </table>
            </div>
          `}

          ${activeTab === 'reviews' && html`
             <div id="reviews">
              <h3 class="text-xl font-bold mb-6">Customer Reviews</h3>
              <div class="flex items-center gap-6 mb-8 pb-8" style="border-bottom: 1px solid var(--border-color);">
                <div class="text-center">
                  <div class="text-5xl font-bold text-main" style="color: var(--text-main);">${product.rating}</div>
                  <div class="rating flex items-center justify-center gap-1 mt-2 text-sm">
                    <i class="fa-solid fa-star"></i><i class="fa-solid fa-star"></i><i class="fa-solid fa-star"></i><i class="fa-solid fa-star"></i><i class="fa-solid fa-star-half-stroke"></i>
                  </div>
                  <div class="text-sm text-muted mt-1">${product.reviews.toLocaleString()} global ratings</div>
                </div>
                <!-- Mock rating bars -->
                <div class="flex-grow flex flex-col gap-2 max-w-sm">
                  ${[5, 4, 3, 2, 1].map((n, i) => html`
                    <div class="flex items-center justify-between gap-4 text-sm font-medium">
                      <span class="text-primary hover:underline cursor-pointer flex-shrink-0" style="width: 60px;">${n} star</span>
                      <div style="flex-grow: 1; height: 16px; background: rgba(0,0,0,0.05); border-radius: 4px; overflow: hidden; border: 1px solid var(--border-color);">
                         <div style="width: ${n === 5 ? '65%' : n === 4 ? '20%' : n === 3 ? '8%' : n === 2 ? '4%' : '3%'}; height: 100%; background-color: var(--secondary-color);"></div>
                      </div>
                      <span class="text-muted flex-shrink-0" style="width: 40px; text-align: right;">${n === 5 ? '65%' : n === 4 ? '20%' : n === 3 ? '8%' : n === 2 ? '4%' : '3%'}</span>
                    </div>
                  `)}
                </div>
              </div>

              <!-- Single Mock Review -->
              <div class="mb-6">
                <div class="flex items-center gap-3 mb-2">
                  <div style="width: 32px; height: 32px; border-radius: 50%; background: #ccc; display: flex; align-items: center; justify-content: center;"><i class="fa-solid fa-user text-white text-xs"></i></div>
                  <span class="font-semibold">Verified Purchaser</span>
                </div>
                <div class="rating flex items-center gap-1 text-sm mb-1" style="color: var(--secondary-color);">
                  <i class="fa-solid fa-star"></i><i class="fa-solid fa-star"></i><i class="fa-solid fa-star"></i><i class="fa-solid fa-star"></i><i class="fa-solid fa-star"></i>
                  <span class="font-bold text-main ml-2" style="color: var(--text-main);">Highly recommended!</span>
                </div>
                <p class="text-sm text-muted mb-2">Reviewed in India on ${new Date().toLocaleDateString()}</p>
                <div class="text-sm font-medium mb-3">
                   <span style="color: #cc0c39;">Verified Purchase</span>
                </div>
                <p class="text-sm leading-relaxed">I've been using this for a few weeks now and absolutely love the quality. It provides excellent value for money. Definitely a solid purchase!</p>
              </div>
            </div>
          `}
        </div>
      </div>
    </main>
  `;
}
