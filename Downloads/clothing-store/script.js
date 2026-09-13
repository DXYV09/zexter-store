const products = [
  {
    id: 1,
    name: 'Wren Trench',
    category: 'outerwear',
    audience: 'women',
    price: 148,
    badge: 'New',
    description: 'Structured outerwear in a relaxed urban fit.',
    detail: 'A sharply tailored trench built for layered transitions and crisp city styling.',
    fabric: 'Italian twill',
    fit: 'Relaxed fit',
    colors: ['#2a2b2f', '#d4b08d', '#8f9b93'],
    image: 'https://images.unsplash.com/photo-1529139574466-a303027c1d8b?auto=format&fit=crop&w=900&q=80',
    reviews: [
      { name: 'Alicia', rating: 5, comment: 'The fit feels premium and the fabric holds shape beautifully.', date: 'May 2026' },
      { name: 'Marcus', rating: 5, comment: 'Perfect for everyday layering without feeling heavy.', date: 'April 2026' },
      { name: 'Leah', rating: 4, comment: 'Looks polished and feels very versatile in both casual and smart outfits.', date: 'March 2026' }
    ]
  },
  {
    id: 2,
    name: 'Harbor Tee',
    category: 'tops',
    audience: 'unisex',
    price: 54,
    badge: 'Best seller',
    description: 'Premium cotton jersey with a clean drape.',
    detail: 'Heavyweight cotton with subtle texture, designed for all-day comfort and clean layering.',
    fabric: 'Organic cotton',
    fit: 'Regular fit',
    colors: ['#f1e8dd', '#4d3e3c', '#738a6d'],
    image: 'https://images.unsplash.com/photo-1483985988355-763728e1935b?auto=format&fit=crop&w=900&q=80',
    reviews: [
      { name: 'Nora', rating: 5, comment: 'Soft, breathable, and the finish looks way more expensive than it is.', date: 'June 2026' },
      { name: 'Jules', rating: 4, comment: 'The drape is exactly what I wanted for a minimal wardrobe.', date: 'May 2026' },
      { name: 'Sam', rating: 5, comment: 'This is my go-to tee for elevated casual looks.', date: 'April 2026' }
    ]
  },
  {
    id: 3,
    name: 'Milo Knit',
    category: 'tops',
    audience: 'men',
    price: 78,
    badge: 'Limited',
    description: 'Soft knit layer for elevated everyday styling.',
    detail: 'A soft knit with refined structure that sits beautifully under jackets and coats.',
    fabric: 'Merino blend',
    fit: 'Modern slim',
    colors: ['#c9b095', '#1a1a1f', '#c7d0c5'],
    image: 'https://images.unsplash.com/photo-1521572267360-ee0c2909d518?auto=format&fit=crop&w=900&q=80',
    reviews: [
      { name: 'Dina', rating: 5, comment: 'Feels premium and dressy enough for evenings without trying too hard.', date: 'June 2026' },
      { name: 'Theo', rating: 4, comment: 'The knit quality is excellent and it layers perfectly.', date: 'May 2026' },
      { name: 'Olivia', rating: 5, comment: 'Very flattering shape and great texture under outerwear.', date: 'April 2026' }
    ]
  },
  {
    id: 4,
    name: 'Noel Trouser',
    category: 'bottoms',
    audience: 'women',
    price: 92,
    badge: 'Popular',
    description: 'A sharp, fluid trouser for all-day comfort.',
    detail: 'Clean lines, comfortable stretch, and a tailored look that transitions effortlessly.',
    fabric: 'Stretch wool blend',
    fit: 'Straight fit',
    colors: ['#818d8c', '#d7c2a4', '#1d2322'],
    image: 'https://images.unsplash.com/photo-1507679799987-c73779587ccf?auto=format&fit=crop&w=900&q=80',
    reviews: [
      { name: 'Mira', rating: 5, comment: 'I wear these constantly. They look dressy but feel easy all day.', date: 'June 2026' },
      { name: 'Chris', rating: 4, comment: 'The fabric moves well and the shape is flattering.', date: 'May 2026' },
      { name: 'Lena', rating: 5, comment: 'Sleek finish and a perfect everyday fit.', date: 'April 2026' }
    ]
  },
  {
    id: 5,
    name: 'Sora Dress',
    category: 'dresses',
    audience: 'women',
    price: 118,
    badge: 'Featured',
    description: 'Minimal silhouette designed for layered styling.',
    detail: 'An elevated minimal dress with relaxed movement and understated luxury.',
    fabric: 'Soft satin weave',
    fit: 'Relaxed midi',
    colors: ['#e1d9d2', '#4f4a47', '#a5a2a0'],
    image: 'https://images.unsplash.com/photo-1496747611176-843222e1e57c?auto=format&fit=crop&w=900&q=80',
    reviews: [
      { name: 'Rina', rating: 5, comment: 'It feels special without being too formal. Very easy to style.', date: 'June 2026' },
      { name: 'Mae', rating: 4, comment: 'Elegant but still casual enough for real life.', date: 'May 2026' },
      { name: 'Elle', rating: 5, comment: 'The cut is beautiful and flattering from every angle.', date: 'April 2026' }
    ]
  },
  {
    id: 6,
    name: 'Aster Cap',
    category: 'accessories',
    audience: 'unisex',
    price: 36,
    badge: 'Add-on',
    description: 'Soft structured cap finished with tonal stitching.',
    detail: 'A compact cap with clean tailoring for easy everyday finishing touches.',
    fabric: 'Cotton twill',
    fit: 'One size',
    colors: ['#d3c8bf', '#2f352f', '#b9af9e'],
    image: 'https://images.unsplash.com/photo-1524504388940-b1c1722653e1?auto=format&fit=crop&w=900&q=80',
    reviews: [
      { name: 'Kian', rating: 5, comment: 'Looks premium and is incredibly easy to wear with everything.', date: 'June 2026' },
      { name: 'Tori', rating: 4, comment: 'The structure is great and the fabric quality feels solid.', date: 'May 2026' },
      { name: 'Jae', rating: 5, comment: 'The perfect finishing piece for a minimal daily wardrobe.', date: 'April 2026' }
    ]
  },
  {
    id: 7,
    name: 'Lark Bomber',
    category: 'outerwear',
    audience: 'men',
    price: 164,
    badge: 'Seasonal',
    description: 'Lightweight bomber built for cool evenings.',
    detail: 'A refined bomber silhouette that layers beautifully for crisp evenings and travel days.',
    fabric: 'Performance nylon',
    fit: 'Relaxed athletic',
    colors: ['#8b6c4d', '#d9d5d0', '#2f3d37'],
    image: 'https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?auto=format&fit=crop&w=900&q=80',
    reviews: [
      { name: 'Harper', rating: 5, comment: 'Perfect weight, amazing structure, and really easy to style.', date: 'June 2026' },
      { name: 'Nate', rating: 5, comment: 'Looks elevated without feeling formal. Great piece.', date: 'May 2026' },
      { name: 'Ava', rating: 4, comment: 'Strong design and very comfortable for long wear.', date: 'April 2026' }
    ]
  },
  {
    id: 8,
    name: 'Vale Tote',
    category: 'accessories',
    audience: 'women',
    price: 72,
    badge: 'New',
    description: 'Versatile carry-all with enough room for city essentials.',
    detail: 'A structured everyday tote designed for commute, travel, and polished practical living.',
    fabric: 'Pebbled vegan leather',
    fit: 'Structured carry-all',
    colors: ['#d4b791', '#5f4a43', '#ece4dc'],
    image: 'https://images.unsplash.com/photo-1525966222134-fcfa99b8ae77?auto=format&fit=crop&w=900&q=80',
    reviews: [
      { name: 'Rae', rating: 5, comment: 'Beautifully made and surprisingly roomy without looking bulky.', date: 'June 2026' },
      { name: 'Drew', rating: 4, comment: 'Looks elevated and works for work, weekend, and travel.', date: 'May 2026' },
      { name: 'Jill', rating: 5, comment: 'The finish is gorgeous and the size is just right.', date: 'April 2026' }
    ]
  }
];

const state = {
  currentCategory: 'all',
  sortBy: 'featured',
  cart: JSON.parse(localStorage.getItem('velaCart') || '[]')
};

const productGrid = document.getElementById('productGrid');
const cartItems = document.getElementById('cartItems');
const cartCount = document.getElementById('cartCount');
const cartToggle = document.getElementById('cartToggle');
const closeCart = document.getElementById('closeCart');
const cartPanel = document.getElementById('cartPanel');
const subtotalValue = document.getElementById('subtotalValue');
const totalValue = document.getElementById('totalValue');
const sortProducts = document.getElementById('sortProducts');
const toast = document.getElementById('toast');
const checkoutButton = document.getElementById('checkoutButton');
const productModal = document.getElementById('productModal');
const modalImage = document.getElementById('modalImage');
const modalTitle = document.getElementById('modalTitle');
const modalDescription = document.getElementById('modalDescription');
const modalCategory = document.getElementById('modalCategory');
const modalPrice = document.getElementById('modalPrice');
const modalBadge = document.getElementById('modalBadge');
const modalColors = document.getElementById('modalColors');
const modalSizes = document.getElementById('modalSizes');
const modalReviews = document.getElementById('modalReviews');
const closeProductModal = document.getElementById('closeProductModal');
const modalAddToBag = document.getElementById('modalAddToBag');
const modalKeepBrowsing = document.getElementById('modalKeepBrowsing');
const reviewSection = document.getElementById('reviewSection');

let activeProduct = null;

const currency = new Intl.NumberFormat('en-US', {
  style: 'currency',
  currency: 'USD'
});

function showToast(message) {
  toast.textContent = message;
  toast.classList.add('show');
  window.clearTimeout(showToast.timeoutId);
  showToast.timeoutId = window.setTimeout(() => {
    toast.classList.remove('show');
  }, 1800);
}

function syncCatalogState() {
  document.querySelectorAll('.filter-btn').forEach((button) => {
    const isActive = button.dataset.filter === state.currentCategory;
    button.classList.toggle('active', isActive);
  });

  document.querySelectorAll('.category-card').forEach((button) => {
    const isActive = button.dataset.category === state.currentCategory;
    button.classList.toggle('active', isActive);
  });
}

function getFilteredProducts() {
  let list = [...products];

  if (state.currentCategory !== 'all') {
    if (state.currentCategory === 'women' || state.currentCategory === 'men') {
      list = list.filter((product) => product.audience === state.currentCategory || product.audience === 'unisex');
    } else if (state.currentCategory === 'sale') {
      list = list.filter((product) => product.badge.toLowerCase().includes('sale') || product.price <= 70);
    } else {
      list = list.filter((product) => product.category === state.currentCategory);
    }
  }

  if (state.sortBy === 'low-high') {
    list.sort((a, b) => a.price - b.price);
  } else if (state.sortBy === 'high-low') {
    list.sort((a, b) => b.price - a.price);
  } else if (state.sortBy === 'name') {
    list.sort((a, b) => a.name.localeCompare(b.name));
  }

  return list;
}

function renderProducts() {
  const visibleProducts = getFilteredProducts();

  productGrid.innerHTML = visibleProducts
    .map(
      (product) => `
        <article class="product-card" data-id="${product.id}">
          <div class="product-image-wrap">
            <img src="${product.image}" alt="${product.name}" />
            <span class="badge">${product.badge}</span>
          </div>
          <div class="product-info">
            <div class="product-meta">
              <span class="product-category">${product.category}</span>
              <span class="product-price">${currency.format(product.price)}</span>
            </div>
            <h3>${product.name}</h3>
            <p>${product.description}</p>
            <div class="product-actions">
              <div class="product-colors" aria-label="Available colors">
                ${product.colors
                  .map((color) => `<span class="color-dot" style="background:${color};"></span>`)
                  .join('')}
              </div>
              <button class="add-button" data-id="${product.id}">Add</button>
            </div>
          </div>
        </article>
      `
    )
    .join('');

  document.querySelectorAll('.product-card').forEach((card) => {
    card.addEventListener('click', (event) => {
      if (event.target.closest('.add-button')) return;
      const productId = Number(card.dataset.id);
      openProductModal(productId);
    });
  });

  document.querySelectorAll('.add-button').forEach((button) => {
    button.addEventListener('click', (event) => {
      event.stopPropagation();
      addToCart(Number(button.dataset.id));
    });
  });
}

function renderReviewCards(reviews) {
  const average = reviews.reduce((sum, review) => sum + review.rating, 0) / reviews.length;

  return `
    <div class="review-summary">
      <div class="review-stars">${'★'.repeat(Math.round(average))}${'☆'.repeat(5 - Math.round(average))}</div>
      <strong>${average.toFixed(1)} / 5</strong>
      <span>${reviews.length} verified reviews</span>
    </div>
    <div class="review-grid">
      ${reviews
        .map(
          (review) => `
            <article class="review-card">
              <div class="review-header">
                <strong>${review.name}</strong>
                <span>${review.date}</span>
              </div>
              <div class="review-stars small">${'★'.repeat(review.rating)}${'☆'.repeat(5 - review.rating)}</div>
              <p>${review.comment}</p>
            </article>
          `
        )
        .join('')}
    </div>
  `;
}

function renderReviewsForProduct(productId) {
  const product = products.find((entry) => entry.id === productId);
  if (!product) return;

  if (modalReviews) {
    modalReviews.innerHTML = renderReviewCards(product.reviews);
  }

  if (reviewSection) {
    const summary = product.reviews.reduce((sum, review) => sum + review.rating, 0) / product.reviews.length;
    reviewSection.innerHTML = `
      <div class="section-heading review-heading">
        <div>
          <p class="eyebrow">Customer feedback</p>
          <h2>${product.name} reviews</h2>
        </div>
        <span class="review-score">${summary.toFixed(1)} / 5</span>
      </div>
      ${renderReviewCards(product.reviews).replace('<div class="review-summary">', '<div class="review-summary highlight">')}
    `;
  }
}

function openProductModal(productId) {
  const product = products.find((entry) => entry.id === productId);
  if (!product) return;

  activeProduct = product;
  modalImage.src = product.image;
  modalImage.alt = product.name;
  modalTitle.textContent = product.name;
  modalDescription.textContent = `${product.detail} ${product.description}`;
  modalCategory.textContent = product.category;
  modalPrice.textContent = currency.format(product.price);
  modalBadge.textContent = product.badge;
  document.getElementById('detailFabric').textContent = product.fabric;
  document.getElementById('detailFit').textContent = product.fit;

  modalColors.innerHTML = product.colors
    .map((color) => `<button type="button" class="swatch" style="background:${color};" aria-label="Choose color"></button>`)
    .join('');

  modalSizes.innerHTML = ['XS', 'S', 'M', 'L', 'XL']
    .map((size) => `<button type="button" class="size-pill">${size}</button>`)
    .join('');

  renderReviewsForProduct(productId);

  productModal.classList.remove('closing');
  productModal.classList.add('open');
  productModal.setAttribute('aria-hidden', 'false');
  document.body.classList.add('modal-open');

  window.setTimeout(() => {
    productModal.classList.add('is-ready');
  }, 30);
}

function closeProductModalPanel() {
  productModal.classList.remove('is-ready');
  productModal.classList.add('closing');
  document.body.classList.remove('modal-open');

  window.setTimeout(() => {
    productModal.classList.remove('open', 'closing');
    productModal.setAttribute('aria-hidden', 'true');
    activeProduct = null;
  }, 220);
}

function addToCart(productId) {
  const existingItem = state.cart.find((item) => item.id === productId);

  if (existingItem) {
    existingItem.quantity += 1;
  } else {
    const product = products.find((entry) => entry.id === productId);
    state.cart.push({ id: product.id, name: product.name, price: product.price, quantity: 1, image: product.image });
  }

  localStorage.setItem('velaCart', JSON.stringify(state.cart));
  renderCart();
  showToast('Added to bag');
}

function updateCartItem(productId, delta) {
  const item = state.cart.find((entry) => entry.id === productId);

  if (!item) return;

  item.quantity += delta;

  if (item.quantity <= 0) {
    state.cart = state.cart.filter((entry) => entry.id !== productId);
  }

  localStorage.setItem('velaCart', JSON.stringify(state.cart));
  renderCart();
}

function renderCart() {
  if (!state.cart.length) {
    cartItems.innerHTML = '<p style="color: var(--muted); margin-top: 8px;">Your bag is empty.</p>';
  } else {
    cartItems.innerHTML = state.cart
      .map(
        (item) => `
          <div class="cart-item">
            <img src="${item.image}" alt="${item.name}" />
            <div>
              <h4>${item.name}</h4>
              <p>${currency.format(item.price)} each</p>
            </div>
            <div class="cart-item-right">
              <span class="item-price">${currency.format(item.price * item.quantity)}</span>
              <div class="quantity-controls">
                <button class="quantity-button" data-action="decrease" data-id="${item.id}" aria-label="Decrease quantity">−</button>
                <span class="quantity-value">${item.quantity}</span>
                <button class="quantity-button" data-action="increase" data-id="${item.id}" aria-label="Increase quantity">+</button>
              </div>
            </div>
          </div>
        `
      )
      .join('');

    document.querySelectorAll('.quantity-button').forEach((button) => {
      button.addEventListener('click', () => {
        const id = Number(button.dataset.id);
        const action = button.dataset.action;
        updateCartItem(id, action === 'increase' ? 1 : -1);
      });
    });
  }

  const itemCount = state.cart.reduce((sum, item) => sum + item.quantity, 0);
  const subtotal = state.cart.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const shipping = subtotal > 0 && subtotal < 120 ? 14 : 0;
  const total = subtotal + shipping;

  cartCount.textContent = String(itemCount);
  subtotalValue.textContent = currency.format(subtotal);
  totalValue.textContent = currency.format(total);
  document.getElementById('shippingValue').textContent = shipping === 0 ? 'Free' : currency.format(shipping);
}

function openCart() {
  cartPanel.classList.add('open');
  cartPanel.setAttribute('aria-hidden', 'false');
}

function closeCartPanel() {
  cartPanel.classList.remove('open');
  cartPanel.setAttribute('aria-hidden', 'true');
}

document.querySelectorAll('.filter-btn').forEach((button) => {
  button.addEventListener('click', () => {
    state.currentCategory = button.dataset.filter;
    syncCatalogState();
    renderProducts();
  });
});

const categoryButtons = document.querySelectorAll('.category-card');
categoryButtons.forEach((button) => {
  button.addEventListener('click', () => {
    const category = button.dataset.category;
    state.currentCategory = category;
    syncCatalogState();
    renderProducts();
    document.getElementById('shop')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  });
});

sortProducts.addEventListener('change', (event) => {
  state.sortBy = event.target.value;
  renderProducts();
});

cartToggle.addEventListener('click', openCart);
closeCart.addEventListener('click', closeCartPanel);
closeProductModal.addEventListener('click', closeProductModalPanel);
modalKeepBrowsing.addEventListener('click', closeProductModalPanel);
productModal.addEventListener('click', (event) => {
  if (event.target.dataset.closeModal === 'true') {
    closeProductModalPanel();
  }
});

modalAddToBag.addEventListener('click', () => {
  if (!activeProduct) return;
  addToCart(activeProduct.id);
  closeProductModalPanel();
});

checkoutButton.addEventListener('click', async () => {
  if (!state.cart.length) {
    showToast('Your bag is empty');
    return;
  }

  checkoutButton.disabled = true;
  checkoutButton.textContent = 'Preparing checkout...';

  try {
    const response = await fetch('/api/create-checkout-session', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({ items: state.cart })
    });

    const data = await response.json();

    if (!response.ok) {
      throw new Error(data.error || 'Checkout could not be started.');
    }

    if (data.url) {
      window.location.href = data.url;
      return;
    }

    throw new Error('No checkout URL returned.');
  } catch (error) {
    console.error(error);
    showToast(error.message || 'Checkout failed');
    checkoutButton.disabled = false;
    checkoutButton.textContent = 'Proceed to checkout';
  }
});

const revealItems = document.querySelectorAll('.reveal');
const revealObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible');
        revealObserver.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.12 }
);

revealItems.forEach((item) => revealObserver.observe(item));

const interactiveCards = document.querySelectorAll('.product-card, .offer-card, .mood-card, .feature-story, .showcase-card');
interactiveCards.forEach((card) => {
  card.addEventListener('pointermove', (event) => {
    const rect = card.getBoundingClientRect();
    const x = (event.clientX - rect.left) / rect.width;
    const y = (event.clientY - rect.top) / rect.height;
    const rotateY = (x - 0.5) * 14;
    const rotateX = (0.5 - y) * 14;
    card.style.transform = `perspective(1200px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-6px)`;
  });

  card.addEventListener('pointerleave', () => {
    card.style.transform = '';
  });
});

window.addEventListener('load', () => {
  const overlay = document.getElementById('launchOverlay');
  if (!overlay) return;

  setTimeout(() => {
    overlay.classList.add('is-hidden');
    setTimeout(() => overlay.remove(), 850);
  }, 1400);
});

syncCatalogState();
renderProducts();
renderCart();
