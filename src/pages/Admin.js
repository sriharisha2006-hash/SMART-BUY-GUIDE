import { html, useState, useMemo } from '../preact.js';
import { categories, getProducts } from '../data/products.js';
import { db } from '../firebase.js';
import { collection, addDoc, deleteDoc, doc, updateDoc } from "https://www.gstatic.com/firebasejs/10.9.0/firebase-firestore.js";

export function Admin({ navigate }) {
  const [formData, setFormData] = useState({
    title: '',
    price: '',
    mrp: '',
    category: categories[0],
    customCategory: '',
    image: '',
    image2: '',
    image3: '',
    description: '',
    rating: '5',
    affiliateUrl: '',
    deal: false
  });

  const [editingId, setEditingId] = useState(null);
  const [message, setMessage] = useState('');
  
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [loginData, setLoginData] = useState({ username: '', password: '' });
  const [loginError, setLoginError] = useState('');
  
  const handleLoginChange = (e) => setLoginData({ ...loginData, [e.target.name]: e.target.value });
  
  const handleLogin = (e) => {
    e.preventDefault();
    if(loginData.username === 'sriharish77' && loginData.password === 'jbss3d3z07') {
      setIsAuthenticated(true);
      setLoginError('');
    } else {
      setLoginError('Invalid Administrator credentials.');
    }
  };

  const handleChange = (e) => {
    const value = e.target.type === 'checkbox' ? e.target.checked : e.target.value;
    setFormData({ ...formData, [e.target.name]: value });
  };

  const handleDeleteProduct = async (productId) => {
    if(confirm("Are you sure you want to delete this product?")) {
      try {
        await deleteDoc(doc(db, "products", productId));
        setMessage("Product deleted successfully!");
        setTimeout(() => setMessage(''), 3000);
      } catch (err) {
        console.error("Delete Error:", err);
        setLoginError("Failed to delete product. Check your permissions.");
      }
    }
  };

  const handleEditProduct = (product) => {
    setEditingId(product.id);
    setFormData({
      title: product.title || '',
      price: product.price || '',
      mrp: product.mrp || '',
      category: product.category || categories[0],
      customCategory: categories.includes(product.category) ? '' : product.category,
      image: product.image || '',
      image2: product.images?.[1] || '',
      image3: product.images?.[2] || '',
      description: product.description || '',
      rating: product.rating || '5',
      affiliateUrl: product.affiliateUrl || '',
      deal: product.deal || false
    });
    // Scroll to form
    window.scrollTo({ top: 0, behavior: 'smooth' });
    setMessage("Editing: " + product.title);
  };

  const products = getProducts();
  
  // Dynamically find all unique categories already in the database
  const dynamicCategories = useMemo(() => {
    const existing = new Set(products.map(p => p.category));
    const combined = new Set([...categories, ...Array.from(existing).filter(Boolean)]);
    return Array.from(combined).sort();
  }, [products]);

  const handleSubmit = (e) => {
    e.preventDefault();
    
    // Create new product object formatted exactly like products.js
    const newProduct = {
      title: formData.title,
      price: parseInt(formData.price),
      mrp: parseInt(formData.mrp) || parseInt(formData.price),
      rating: parseFloat(formData.rating),
      reviews: Math.floor(Math.random() * 500) + 10, // Mock reviews
      image: formData.image || 'https://via.placeholder.com/400?text=No+Image',
      images: [formData.image, formData.image2, formData.image3].filter(Boolean),
      category: formData.category === 'Custom' ? (formData.customCategory || 'Uncategorized') : formData.category,
      description: formData.description,
      pros: ["Admin Custom Product"],
      cons: [],
      tags: ["New Release"],
      affiliateUrl: formData.affiliateUrl || 'https://amazon.in',
      deal: formData.deal,
      dealCreatedAt: formData.deal ? (editingId ? (products.find(p => p.id === editingId)?.dealCreatedAt || Date.now()) : Date.now()) : null
    };

    if (editingId) {
      // Update existing
      updateDoc(doc(db, "products", editingId), newProduct)
        .then(() => {
          setMessage('Product updated successfully in the cloud!');
          resetForm();
        })
        .catch(err => setLoginError("Error updating: " + err.message));
    } else {
      // Create new
      addDoc(collection(db, "products"), newProduct)
        .then(() => {
          setMessage('New product pushed live to Firebase!');
          resetForm();
        })
        .catch(err => setLoginError("Error saving: " + err.message));
    }
  };

  const resetForm = () => {
    setEditingId(null);
    setFormData({
      title: '', price: '', mrp: '', category: categories[0], customCategory: '', image: '', image2: '', image3: '', description: '', rating: '5', affiliateUrl: '', deal: false
    });
    setTimeout(() => setMessage(''), 3000);
  };

  if (!isAuthenticated) {
    return html`
      <main class="container flex justify-center items-center mt-12 mb-12" style="min-height: 60vh;">
        <div class="card p-8" style="max-width: 400px; width: 100%; border-top: 4px solid var(--primary-color);">
          <div class="text-center mb-6">
            <div style="width: 64px; height: 64px; background: rgba(0,113,133,0.1); border-radius: 50%; display: flex; align-items: center; justify-content: center; margin: 0 auto 1rem; color: var(--primary-color); font-size: 1.5rem;">
               <i class="fa-solid fa-user-shield"></i>
            </div>
            <h1 class="text-2xl font-bold">Admin Access</h1>
            <p class="text-sm text-muted mt-2">Please log in to manage your affiliate products and inventory.</p>
          </div>
          
          ${loginError ? html`<div style="color: #cc0c39; font-size: 0.85rem; font-weight: bold; margin-bottom: 1rem; text-align: center; border: 1px solid #cc0c39; padding: 0.5rem; border-radius: 4px; background: rgba(204,12,57,0.05);">${loginError}</div>` : ''}

          <form class="flex flex-col gap-4" onSubmit=${handleLogin}>
            <div>
              <label class="font-semibold text-sm mb-1 block">Username</label>
              <input type="text" name="username" value=${loginData.username} onChange=${handleLoginChange} class="search-input" style="border: 1px solid var(--border-color); border-radius: 4px;" required placeholder="Username" />
            </div>
            <div>
              <label class="font-semibold text-sm mb-1 block">Password</label>
              <input type="password" name="password" value=${loginData.password} onChange=${handleLoginChange} class="search-input" style="border: 1px solid var(--border-color); border-radius: 4px;" required placeholder="Password" />
            </div>
            <button type="submit" class="btn btn-primary mt-4" style="width: 100%;">Login securely</button>
          </form>
        </div>
      </main>
    `;
  }

  return html`
    <main class="container mt-8 mb-12">
      <div class="flex items-center justify-between mb-8">
        <h1 class="text-3xl font-bold flex items-center gap-3">
          <i class="fa-solid fa-lock text-primary"></i> Admin Dashboard
        </h1>
        <button class="btn btn-outline" onClick=${() => { setIsAuthenticated(false); setLoginData({username:'', password:''}); }}>
          Logout
        </button>
      </div>

      ${message ? html`
        <div style="background: rgba(0,200,83,0.1); color: #008a38; padding: 1rem; border-radius: 8px; margin-bottom: 2rem; border: 1px solid rgba(0,200,83,0.2);">
          ${message}
        </div>
      ` : ''}

      <div class="grid grid-cols-1 md:grid-cols-2 gap-8">
        
        <!-- Add Product Form -->
        <div class="card p-6 border-t-4" style="border-top: 4px solid var(--primary-color);">
          <h2 class="text-xl font-bold mb-6">${editingId ? 'Edit Product Details' : 'Add New Affiliate Product'}</h2>
          
          <form class="flex flex-col gap-4" onSubmit=${handleSubmit}>
            <div>
              <label class="font-semibold text-sm mb-1 block">Product Title <span class="text-secondary">*</span></label>
              <input type="text" name="title" value=${formData.title} onChange=${handleChange} class="search-input" style="border: 1px solid var(--border-color); border-radius: 4px;" required placeholder="e.g. Sony Headphones" />
            </div>

            <div class="flex gap-4">
              <div style="flex-grow: 1;">
                <label class="font-semibold text-sm mb-1 block">Selling Price (₹) <span class="text-secondary">*</span></label>
                <input type="number" name="price" value=${formData.price} onChange=${handleChange} class="search-input" style="border: 1px solid var(--border-color); border-radius: 4px;" required placeholder="1500" />
              </div>
              <div style="flex-grow: 1;">
                <label class="font-semibold text-sm mb-1 block">M.R.P (₹)</label>
                <input type="number" name="mrp" value=${formData.mrp} onChange=${handleChange} class="search-input" style="border: 1px solid var(--border-color); border-radius: 4px;" placeholder="2000" />
              </div>
            </div>

            <div class="flex gap-4">
              <div style="flex-grow: 1;">
                <label class="font-semibold text-sm mb-1 block">Category</label>
                <select name="category" value=${formData.category} onChange=${handleChange} class="search-input" style="border: 1px solid var(--border-color); border-radius: 4px; padding: 0.5rem;">
                  ${dynamicCategories.map(cat => html`<option value=${cat}>${cat}</option>`)}
                  <option value="Custom">+ Add New Custom Category</option>
                </select>
                ${formData.category === 'Custom' ? html`
                  <input type="text" name="customCategory" value=${formData.customCategory} onChange=${handleChange} class="search-input mt-2" style="border: 1px solid var(--border-color); border-radius: 4px;" placeholder="Type your category name (e.g. Beauty)" required />
                ` : ''}
              </div>
              <div style="flex-grow: 1;">
                <label class="font-semibold text-sm mb-1 block">Star Rating (1-5)</label>
                <input type="number" step="0.1" max="5" min="1" name="rating" value=${formData.rating} onChange=${handleChange} class="search-input" style="border: 1px solid var(--border-color); border-radius: 4px;" />
              </div>
            </div>

            <div>
              <label class="font-semibold text-sm mb-1 block">Primary Image URL <span class="text-secondary">*</span></label>
              <input type="url" name="image" value=${formData.image} onChange=${handleChange} class="search-input" style="border: 1px solid var(--border-color); border-radius: 4px;" placeholder="https://..." required />
            </div>
            
            <div class="flex gap-4">
              <div style="flex-grow: 1;">
                <label class="font-semibold text-sm mb-1 block">Image 2 (Optional)</label>
                <input type="url" name="image2" value=${formData.image2} onChange=${handleChange} class="search-input" style="border: 1px solid var(--border-color); border-radius: 4px;" placeholder="https://..." />
              </div>
              <div style="flex-grow: 1;">
                <label class="font-semibold text-sm mb-1 block">Image 3 (Optional)</label>
                <input type="url" name="image3" value=${formData.image3} onChange=${handleChange} class="search-input" style="border: 1px solid var(--border-color); border-radius: 4px;" placeholder="https://..." />
              </div>
            </div>

            <div>
              <label class="font-semibold text-sm mb-1 block">Your Affiliate Link</label>
              <input type="url" name="affiliateUrl" value=${formData.affiliateUrl} onChange=${handleChange} class="search-input" style="border: 1px solid var(--border-color); border-radius: 4px;" placeholder="https://amazon.in/dp/B08.../?tag=yourid" required />
            </div>

            <div>
              <label class="font-semibold text-sm mb-1 block">Product Description</label>
              <textarea name="description" value=${formData.description} onChange=${handleChange} class="search-input" style="border: 1px solid var(--border-color); border-radius: 4px; min-height: 100px;" placeholder="Write a highly converting description..."></textarea>
            </div>

            <label class="flex items-center gap-2 mt-2 cursor-pointer font-semibold">
              <input type="checkbox" name="deal" checked=${formData.deal} onChange=${handleChange} style="width: 20px; height: 20px;" />
              Feature in "Today's Deals"?
            </label>

            <div class="flex gap-4 mt-4">
              <button type="submit" class="btn btn-primary" style="flex-grow: 1;">
                <i class="fa-solid ${editingId ? 'fa-save' : 'fa-plus'}"></i> ${editingId ? 'Update Changes' : 'Add Product'}
              </button>
              ${editingId ? html`
                <button type="button" class="btn btn-outline" onClick=${resetForm} style="border-color: #666; color: #666;">Cancel</button>
              ` : ''}
            </div>
          </form>
        </div>

        <!-- Info / Dashboard Stats -->
        <div class="flex flex-col gap-6">
          <div class="card p-6 bg-[var(--surface-color)] border">
            <h3 class="font-bold text-lg mb-2"><i class="fa-solid fa-cloud text-primary mr-2"></i>Live Firebase Integration</h3>
            <p class="text-muted text-sm mb-4">Products added through this dashboard are securely pushed right to your Firebase cloud database and instantly sync across all devices via the onSnapshot realtime listener!</p>
            <div class="flex items-center gap-4 mt-2">
              <div class="text-center p-4 rounded-lg" style="background: rgba(0,113,133,0.1); width: 100%;">
                <div class="text-3xl font-bold text-primary">${getProducts().length}</div>
                <div class="text-xs uppercase font-bold text-muted mt-1">Total Active Products</div>
              </div>
            </div>
          </div>
          
          <div class="card p-6" style="background: var(--background-color);">
            <h4 class="font-bold mb-2">Want to remove old products?</h4>
            <p class="text-sm text-muted">Go to your Firebase Console > Firestore Database to permanently delete any products dynamically hosted in the cloud!</p>
          </div>
        </div>

      </div>

      <!-- Manage Inventory Table -->
      <div class="card mt-12 p-6 overflow-x-auto">
        <h2 class="text-xl font-bold mb-6 flex items-center gap-2">
          <i class="fa-solid fa-list-check"></i> Manage Inventory
        </h2>
        
        <table style="width: 100%; border-collapse: collapse; min-width: 600px;">
          <thead>
            <tr style="border-bottom: 2px solid var(--border-color); text-left;">
              <th style="padding: 1rem 0.5rem; font-size: 0.85rem; text-transform: uppercase;">Image</th>
              <th style="padding: 1rem 0.5rem; font-size: 0.85rem; text-transform: uppercase;">Product Name</th>
              <th style="padding: 1rem 0.5rem; font-size: 0.85rem; text-transform: uppercase;">Category</th>
              <th style="padding: 1rem 0.5rem; font-size: 0.85rem; text-transform: uppercase;">Price</th>
              <th style="padding: 1rem 0.5rem; font-size: 0.85rem; text-transform: uppercase; text-align: right;">Action</th>
            </tr>
          </thead>
          <tbody>
            ${products.length === 0 ? html`
              <tr>
                <td colspan="5" style="padding: 3rem; text-align: center;" class="text-muted italic">
                  No products found in the database. Add your first one above!
                </td>
              </tr>
            ` : products.map(p => html`
              <tr style="border-bottom: 1px solid var(--border-color); vertical-align: middle;">
                <td style="padding: 1rem 0.5rem;">
                  <img src=${p.image} style="width: 40px; height: 40px; object-fit: cover; border-radius: 4px;" />
                </td>
                <td style="padding: 1rem 0.5rem; font-weight: 600; font-size: 0.95rem;">${p.title}</td>
                <td style="padding: 1rem 0.5rem;"><span class="badge" style="position: static; font-size: 0.75rem;">${p.category}</span></td>
                <td style="padding: 1rem 0.5rem; font-weight: 700;">₹${p.price.toLocaleString('en-IN')}</td>
                <td style="padding: 1rem 0.5rem; text-align: right; display: flex; gap: 0.5rem; justify-content: flex-end;">
                  <button onClick=${() => handleEditProduct(p)} class="btn btn-outline" style="padding: 0.4rem 0.8rem; border-color: var(--primary-color); color: var(--primary-color); font-size: 0.85rem;">
                    <i class="fa-solid fa-pen-to-square"></i> Edit
                  </button>
                  <button onClick=${() => handleDeleteProduct(p.id)} class="btn btn-outline" style="padding: 0.4rem 0.8rem; border-color: #cc0c39; color: #cc0c39; font-size: 0.85rem;">
                    <i class="fa-solid fa-trash-can"></i> Delete
                  </button>
                </td>
              </tr>
            `)}
          </tbody>
        </table>
      </div>
    </main>
  `;
}
