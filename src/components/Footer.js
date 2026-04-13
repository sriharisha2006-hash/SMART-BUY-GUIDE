import { html, useState } from '../preact.js';
import { db } from '../firebase.js';
import { collection, addDoc, serverTimestamp } from "https://www.gstatic.com/firebasejs/10.9.0/firebase-firestore.js";

export function Footer() {
  const [feedback, setFeedback] = useState('');
  const [feedbackStatus, setFeedbackStatus] = useState('');

  const submitFeedback = (e) => {
    e.preventDefault();
    if (!feedback) return;
    
    setFeedbackStatus('Sending...');
    addDoc(collection(db, "feedback"), {
      message: feedback,
      timestamp: serverTimestamp()
    }).then(() => {
      setFeedback('');
      setFeedbackStatus('Sent! Thank you.');
      setTimeout(() => setFeedbackStatus(''), 3000);
    }).catch(err => {
      console.error(err);
      setFeedbackStatus('Failed to send.');
      setTimeout(() => setFeedbackStatus(''), 3000);
    });
  };

  return html`
    <footer class="footer">
      <div class="container grid gap-8" style="grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));">
        
        <div>
          <h3 class="text-xl mb-4 font-bold" style="color: var(--secondary-color);">SmartBuyGuide</h3>
          <p class="text-sm text-gray-400 mb-4">
            Your trusted source for discovering, comparing, and choosing the best products on Amazon India.
          </p>
          <div class="flex gap-4">
            <a href="https://www.instagram.com/smartbuy_guide_?igsh=MXV1d2dibTNraDd6eg==" target="_blank" rel="noopener noreferrer" class="btn btn-outline insta-btn" style="border-radius: 50%; padding: 0.5rem; width: 40px; height: 40px; display: flex; justify-content: center; align-items: center; border-color: #555; transition: 0.3s;" onMouseEnter=${(e) => e.currentTarget.style.color = '#E1306C'} onMouseLeave=${(e) => e.currentTarget.style.color = 'inherit'}>
              <i class="fa-brands fa-instagram text-xl"></i>
            </a>
          </div>
        </div>

        <div>
          <h4 class="text-lg mb-4 font-semibold">Quick Links</h4>
          <ul class="flex flex-col gap-2">
            <li><a href="#/products">All Products</a></li>
            <li><a href="#/deals">Today's Deals</a></li>
            <li><a href="#/comparison">Compare Products</a></li>
            <li><a href="#/blog">Buying Guides</a></li>
          </ul>
        </div>

        <div>
          <h4 class="text-lg mb-4 font-semibold">Categories</h4>
          <ul class="flex flex-col gap-2">
            <li><a href="#/products">Electronics</a></li>
            <li><a href="#/products">Home Appliances</a></li>
            <li><a href="#/products">Fitness & Sports</a></li>
            <li><a href="#/products">Computers & Laptops</a></li>
          </ul>
        </div>

        <div>
          <h4 class="text-lg mb-4 font-semibold">We Value Your Feedback</h4>
          <p class="text-sm mb-4">Help us improve SmartBuyGuide by leaving your thoughts or suggestions.</p>
          <form class="flex" onSubmit=${submitFeedback}>
            <input type="text" placeholder="Your feedback..." value=${feedback} onChange=${(e) => setFeedback(e.target.value)} required style="padding: 0.75rem; border-radius: 4px 0 0 4px; border: none; outline: none; flex-grow: 1; color: #111;" />
            <button type="submit" class="btn btn-primary" style="border-radius: 0 4px 4px 0; padding: 0.75rem 1rem;">
              ${feedbackStatus === 'Sending...' ? '...' : (feedbackStatus || 'Submit')}
            </button>
          </form>
        </div>

      </div>
      
      <div class="container text-center mt-12 pt-8 text-sm text-gray-500" style="border-top: 1px solid #333;">
        <p>&copy; ${new Date().getFullYear()} SmartBuyGuide. All rights reserved.</p>
        <p class="mt-2 text-xs">As an Amazon Associate I earn from qualifying purchases.</p>
      </div>
    </footer>
  `;
}
