import { html, useState } from '../preact.js';
import { getProducts } from '../data/products.js';

export function Comparison({ navigate }) {
  const products = getProducts();
  const [selectedIds, setSelectedIds] = useState([]);

  const toggleProduct = (id) => {
    const stringId = String(id);
    if (selectedIds.includes(stringId)) {
      setSelectedIds(selectedIds.filter(x => x !== stringId));
    } else {
      if (selectedIds.length < 4) {
        setSelectedIds([...selectedIds, stringId]);
      } else {
        alert("You can only compare up to 4 products at a time.");
      }
    }
  };

  const selectedProducts = selectedIds.map(id => products.find(p => String(p.id) === String(id))).filter(Boolean);

  return html`
    <main class="container mt-8 mb-12" style="min-height: 80vh;">
      <h1 class="text-3xl font-bold mb-6">Compare Products</h1>
      <p class="text-muted mb-8">Select up to 4 products to compare their features, prices, and specs side-by-side.</p>
      
      <div class="mb-12">
        <h3 class="text-xl font-bold mb-4">Select Products for Comparison</h3>
        <div class="flex flex-wrap gap-2">
          ${products.map(p => html`
            <button 
              class="btn ${selectedIds.includes(String(p.id)) ? 'btn-primary' : 'btn-outline'}" 
              style="padding: 0.5rem 1rem; border-radius: 20px; font-size: 0.85rem;"
              onClick=${() => toggleProduct(p.id)}
            >
               ${selectedIds.includes(String(p.id)) ? html`<i class="fa-solid fa-check mr-2"></i>` : html`<i class="fa-solid fa-plus mr-2"></i>`}
               ${p.title.substring(0, 30)}...
            </button>
          `)}
        </div>
      </div>

      ${selectedProducts.length > 0 ? html`
        <div class="card overflow-x-auto" style="border: 1px solid var(--border-color); background: var(--surface-color);">
           <table style="width: 100%; min-width: 800px; border-collapse: collapse; text-align: left;">
              <thead>
                <tr>
                   <th style="padding: 1.5rem; border-bottom: 2px solid var(--border-color); border-right: 1px solid var(--border-color); width: 20%; background: var(--background-color);">Features</th>
                   ${selectedProducts.map(p => html`
                     <th class="text-center" style="padding: 1.5rem; border-bottom: 2px solid var(--border-color); border-right: 1px solid var(--border-color); width: ${(80 / selectedProducts.length)}%;">
                        <div style="height: 150px; display: flex; align-items: center; justify-content: center; margin-bottom: 1rem;"><img src=${p.image} style="max-height: 100px; object-fit: contain; cursor: pointer;" onClick=${() => navigate('/product/' + p.id)} /></div>
                        <h4 class="font-bold text-sm mb-2 hover:text-primary cursor-pointer tooltip" title=${p.title} onClick=${() => navigate('/product/' + p.id)} style="display: -webkit-box; -webkit-line-clamp: 2; -webkit-box-orient: vertical; overflow: hidden;">${p.title}</h4>
                        <div class="text-xl font-bold text-main" style="color: #b12704;">₹${p.price.toLocaleString('en-IN')}</div>
                     </th>
                   `)}
                </tr>
              </thead>
              <tbody>
                <tr style="border-botYtom: 1px solid var(--border-color);">
                   <td class="font-medium text-muted" style="padding: 1rem 1.5rem; border-right: 1px solid var(--border-color); background: var(--background-color);">Category</td>
                   ${selectedProducts.map(p => html`<td style="padding: 1rem 1.5rem; border-right: 1px solid var(--border-color); text-align: center;">${p.category}</td>`)}
                </tr>
                <tr style="border-bottom: 1px solid var(--border-color);">
                   <td class="font-medium text-muted" style="padding: 1rem 1.5rem; border-right: 1px solid var(--border-color); background: var(--background-color);">Rating</td>
                   ${selectedProducts.map(p => html`
                     <td style="padding: 1rem 1.5rem; border-right: 1px solid var(--border-color); text-align: center;">
                       <div class="rating flex items-center justify-center gap-1">
                          <i class="fa-solid fa-star text-secondary"></i>
                          <span class="font-bold ml-1">${p.rating}</span>
                       </div>
                       <div class="text-xs text-muted mt-1">(${p.reviews.toLocaleString()})</div>
                     </td>
                   `)}
                </tr>
                <tr style="border-bottom: 1px solid var(--border-color);">
                   <td class="font-medium text-muted" style="padding: 1rem 1.5rem; border-right: 1px solid var(--border-color); background: var(--background-color);">Best For</td>
                   ${selectedProducts.map(p => html`
                     <td style="padding: 1rem 1.5rem; border-right: 1px solid var(--border-color); text-align: center;">
                       ${p.tags && p.tags[0] ? html`<span class="badge" style="position: static; font-size: 0.75rem; border-radius: 4px; border: 1px solid var(--primary-color); color: var(--primary-color); padding: 0.25rem 0.5rem;">${p.tags[0]}</span>` : '-'}
                     </td>
                   `)}
                </tr>
                <tr>
                   <td class="font-medium text-muted" style="padding: 1.5rem; border-right: 1px solid var(--border-color); background: var(--background-color);">Action</td>
                   ${selectedProducts.map(p => html`
                     <td style="padding: 1.5rem; border-right: 1px solid var(--border-color); text-align: center;">
                       <button class="btn btn-primary" style="width: 100%; padding: 0.75rem 0.5rem; font-size: 0.9rem;" onClick=${() => window.open(p.affiliateUrl || 'https://amazon.in', '_blank')}>
                         Check Price
                       </button>
                     </td>
                   `)}
                </tr>
              </tbody>
           </table>
        </div>
      ` : html`
        <div class="text-center mt-12 mb-12 p-8 border rounded-lg" style="border-color: var(--border-color); border-style: dashed;">
          <h3 class="text-xl font-bold text-muted">Select products above to start comparing</h3>
        </div>
      `}
    </main>
  `;
}
