import { html } from '../preact.js';
import { getDeals } from '../data/products.js';
import { ProductCard } from '../components/ProductCard.js';

export function Deals({ navigate }) {
  const deals = getDeals();

  return html`
    <main class="container mt-8 mb-12" style="min-height: 80vh;">
      <div class="card p-8 mb-8" style="background: linear-gradient(135deg, #cc0c39 0%, #ff4d4d 100%); color: white; border: none;">
        <h1 class="text-4xl font-bold mb-4 flex items-center gap-4">
           <i class="fa-solid fa-gift text-5xl opacity-80"></i> Exclusive Amazon Deals
        </h1>
        <p class="text-xl opacity-90">Grab them before they're gone! Handpicked tech, fashion and appliances at massive discounts.</p>
        <p class="text-sm mt-4 font-semibold p-2 bg-white bg-opacity-20 inline-block rounded-md"><i class="fa-regular fa-clock"></i> Limited Time Offers ✨ Updated Daily</p>
      </div>

      <div class="flex items-center justify-between mb-6">
        <h2 class="text-2xl font-bold flex items-center gap-2">
          <i class="fa-solid fa-fire text-secondary"></i> Lightning Deals
        </h2>
      </div>

      <div class="grid grid-cols-1 grid-cols-2 grid-cols-3 gap-6">
         ${deals.map(product => html`<${ProductCard} product=${product} navigate=${navigate} />`)}
      </div>
    </main>
  `;
}
