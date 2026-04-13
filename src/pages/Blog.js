import { html, useState } from '../preact.js';

export function Blog({ navigate }) {
  const [activePost, setActivePost] = useState(null);

  const posts = [
    {
      id: 1,
      title: "Top Online Shopping Tips to Save Money",
      excerpt: "Online shopping is convenient, but it’s easy to overspend if you’re not careful. Always compare prices across different websites...",
      content: "Online shopping is convenient, but it’s easy to overspend if you’re not careful. Always compare prices across different websites before buying. Look for discount codes and seasonal sales to get the best deals.\n\nCheck product reviews and ratings to avoid poor-quality items. Also, make sure to buy only from trusted websites to stay safe.\n\nConclusion: With smart shopping habits, you can save money and still get the best products online.",
      image: "https://img.freepik.com/free-photo/black-friday-sales-sign-neon-light_23-2151833076.jpg?semt=ais_incoming&w=740&q=80",
      date: "Mar 27, 2026",
      category: "E-Commerce"
    },
    {
      id: 2,
      title: "Simple Study Tips for Students",
      excerpt: "Studying doesn’t have to be stressful. Start by creating a daily study schedule and stick to it. Break your study time into short sessions...",
      content: "Studying doesn’t have to be stressful. Start by creating a daily study schedule and stick to it. Break your study time into short sessions to stay focused.\n\nAvoid distractions like mobile phones while studying. Take small breaks to refresh your mind and improve concentration.\n\nConclusion: Consistency and focus are the keys to better learning and good results.",
      image: "https://media.istockphoto.com/id/1326575362/photo/school-backpack-with-different-colorful-stationery-products-on-blue-background.jpg?s=612x612&w=0&k=20&c=EtwLlHEOpfvL0NldrN67wFhi_yefoBTMmsOjug7NF1M=",
      date: "Mar 25, 2026",
      category: "Education"
    },
    {
      id: 3,
      title: "Why You Should Read Reviews Before Buying a Product",
      excerpt: "Before buying any product, it’s important to read customer reviews. Reviews give you real insights into the product’s quality...",
      content: "Before buying any product, it’s important to read customer reviews. Reviews give you real insights into the product’s quality, performance, and durability.\n\nLook for both positive and negative feedback to get a balanced understanding. This helps you avoid bad purchases and choose the right product.\n\nConclusion: Reading reviews can save you time, money, and disappointment.",
      image: "https://assets.aboutamazon.com/dims4/default/a625788/2147483647/strip/true/crop/1279x720+0+0/resize/1240x698!/quality/90/?url=https%3A%2F%2Famazon-blogs-brightspot.s3.amazonaws.com%2F40%2Fb2%2F20d55caf4a7ab628547830a7e034%2Fexports-smbhav.jpg",
      date: "Mar 20, 2026",
      category: "Guide"
    }
  ];

  return html`
    <main class="container mt-8 mb-12" style="min-height: 80vh;">
      <h1 class="text-3xl font-bold mb-6">Buying Guides & Reviews</h1>
      <p class="text-muted mb-8 text-lg" style="max-width: 600px;">Expert advice, side-by-side comparisons, and detailed product reviews to make your shopping experience seamless.</p>

      <div class="grid grid-cols-1 grid-cols-2 grid-cols-3 gap-8">
        ${posts.map(post => html`
           <article class="card flex flex-col" style="cursor: pointer; border: 1px solid var(--border-color);" onClick=${() => setActivePost(post)}>
             <div class="product-img-wrapper" style="padding-top: 60%; background: #f0f0f0;">
                <img src=${post.image} alt=${post.title} style="object-fit: cover; opacity: 0.9;" />
                <span class="badge" style="background: rgba(0,0,0,0.7); color: white; border-radius: 4px; padding: 0.35rem 0.5rem; top: auto; bottom: 0.5rem; left: 0.5rem;">${post.category}</span>
             </div>
             <div class="p-6 flex flex-col flex-grow gap-3 text-left">
                <span class="text-xs font-semibold uppercase text-muted" style="letter-spacing: 1px;">${post.date}</span>
                <h3 class="text-xl font-bold hover:text-primary transition-colors">${post.title}</h3>
                <p class="text-sm text-muted leading-relaxed flex-grow">${post.excerpt}</p>
                <div class="mt-4 pt-4 border-t" style="border-top: 1px solid var(--border-color); display: flex; align-items: center; justify-content: space-between;">
                   <span class="text-sm font-semibold flex items-center gap-2 hover:text-primary" style="color: var(--primary-color);">Read Full Article <i class="fa-solid fa-arrow-right text-xs"></i></span>
                </div>
             </div>
           </article>
        `)}
      </div>

      <!-- Article Modal Overlay -->
      ${activePost ? html`
        <div style="position: fixed; inset: 0; background: rgba(0,0,0,0.85); z-index: 1000; display: flex; justify-content: center; align-items: center; padding: 2rem;">
          <div class="card" style="background: var(--surface-color); max-width: 800px; width: 100%; max-height: 90vh; overflow-y: auto; padding: 0; position: relative;">
            <button class="btn btn-outline" style="position: absolute; top: 1rem; right: 1rem; border-radius: 50%; width: 40px; height: 40px; background: rgba(0,0,0,0.5); border: none; color: white;" onClick=${() => setActivePost(null)}>
              <i class="fa-solid fa-times"></i>
            </button>
            <img src=${activePost.image} alt="Header" style="width: 100%; height: 350px; object-fit: cover;" />
            <div style="padding: 3rem;">
               <span class="badge mb-4" style="background: var(--primary-color); color: white;">${activePost.category}</span>
               <h2 class="text-3xl font-bold mb-6">${activePost.title}</h2>
               <div class="text-lg leading-relaxed text-muted whitespace-pre-line" style="line-height: 1.8;">
                 ${activePost.content}
               </div>
               <button class="btn btn-primary mt-8" onClick=${() => setActivePost(null)}>Complete Reading</button>
            </div>
          </div>
        </div>
      ` : ''}
    </main>
  `;
}
