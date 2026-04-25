const express = require('express');
const session = require('express-session');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.static(path.join(__dirname, 'public')));
app.use(express.urlencoded({ extended: true }));
app.use(express.json());
app.use(session({
  secret: 'silkbar-2024',
  resave: false,
  saveUninitialized: true,
  cookie: { maxAge: 24 * 60 * 60 * 1000 }
}));

const product = {
  name: 'Mini Lisseur Sans Fil 2-en-1',
  subtitle: 'Lisse & Boucle en quelques secondes',
  price: 79.99,
  originalPrice: 129.99,
  aliexpressUrl: 'https://fr.aliexpress.com/item/1005011743169837.html',
  rating: 4.8,
  reviews: 2347,
  colors: ['Rose', 'Mauve', 'Noir', 'Or'],
  features: [
    '🔋 Sans fil — Liberté totale de mouvement',
    '🔥 Température constante 180°C',
    '💇 2-en-1 : lisse ET boucle',
    '⚡ Prêt en 30 secondes',
    '✈️ Format voyage ultra-compact',
    '🛡️ Revêtement céramique protecteur'
  ]
};

const layout = (content, cartCount = 0) => `<!DOCTYPE html>
<html lang="fr">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<title>SilkBar — Le lisseur qui libère</title>
<link rel="preconnect" href="https://fonts.googleapis.com">
<link href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,300;0,400;0,600;1,300;1,400&family=DM+Sans:wght@300;400;500&display=swap" rel="stylesheet">
<link rel="stylesheet" href="/css/style.css">
</head>
<body>
<nav class="navbar">
  <a href="/" class="logo">Silk<span>Bar</span></a>
  <ul class="nav-links">
    <li><a href="/">Accueil</a></li>
    <li><a href="/product">Boutique</a></li>
  </ul>
  <a href="/cart" class="cart-btn">
    🛍️ ${cartCount > 0 ? `<span class="cart-badge">${cartCount}</span>` : ''}
  </a>
</nav>
${content}
<footer class="footer">
  <div class="footer-inner">
    <div class="footer-brand">
      <span class="logo">Silk<span>Bar</span></span>
      <p>La beauté sans fil, sans limites.</p>
    </div>
    <div class="footer-links">
      <a href="/product">Boutique</a>
      <a href="/cart">Panier</a>
    </div>
    <p class="footer-copy">© 2024 SilkBar. Tous droits réservés.</p>
  </div>
</footer>
</body></html>`;

app.use((req, res, next) => {
  if (!req.session.cart) req.session.cart = [];
  next();
});

function cartCount(req) {
  return (req.session.cart || []).reduce((s, i) => s + i.qty, 0);
}

// HOME
app.get('/', (req, res) => {
  res.send(layout(`
<section class="hero">
  <div class="hero-content">
    <span class="hero-tag">✦ Nouveau · Sans fil</span>
    <h1>La liberté<br><em>entre tes mains</em></h1>
    <p>Le mini lisseur 2-en-1 qui lisse ET boucle en 30 secondes — sans câble, sans compromis.</p>
    <div class="hero-cta">
      <a href="/product" class="btn-primary">Découvrir →</a>
      <div class="hero-price">
        <span class="price-main">79,99€</span>
        <span class="price-old">129,99€</span>
        <span class="price-badge">-38%</span>
      </div>
    </div>
    <div class="hero-stats">
      <div class="stat"><strong>10k+</strong><span>Clientes</span></div>
      <div class="stat-divider"></div>
      <div class="stat"><strong>4.8★</strong><span>Note moyenne</span></div>
      <div class="stat-divider"></div>
      <div class="stat"><strong>30j</strong><span>Satisfait ou remboursé</span></div>
    </div>
  </div>
  <div class="hero-visual">
    <div class="hero-image-box">
      <div class="product-silhouette">
        <div class="prod-shape prod-1"></div>
        <div class="prod-shape prod-2"></div>
        <div class="floating-badge badge-1">Sans fil</div>
        <div class="floating-badge badge-2">2-en-1</div>
        <div class="floating-badge badge-3">180°C</div>
      </div>
    </div>
  </div>
</section>

<section class="features-strip">
  <div class="features-inner">
    <div class="feat">🚚 Livraison gratuite dès 50€</div>
    <div class="feat-sep">·</div>
    <div class="feat">🔒 Paiement sécurisé</div>
    <div class="feat-sep">·</div>
    <div class="feat">↩️ Retours sous 30 jours</div>
    <div class="feat-sep">·</div>
    <div class="feat">⭐ 10 000+ clientes satisfaites</div>
  </div>
</section>

<section class="why-section">
  <div class="section-header">
    <span class="section-tag">Pourquoi SilkBar ?</span>
    <h2>Conçu pour ta liberté</h2>
  </div>
  <div class="why-grid">
    <div class="why-card"><div class="why-icon">🔋</div><h3>100% sans fil</h3><p>Finis les câbles enchevêtrés.</p></div>
    <div class="why-card why-card--featured"><div class="why-icon">⚡</div><h3>Prêt en 30 sec</h3><p>Parfait pour les matins pressés.</p></div>
    <div class="why-card"><div class="why-icon">🌡️</div><h3>Température constante</h3><p>180°C stables, résultat pro.</p></div>
    <div class="why-card"><div class="why-icon">💇</div><h3>2-en-1 polyvalent</h3><p>Lisse ou boucle selon ton humeur.</p></div>
    <div class="why-card"><div class="why-icon">✈️</div><h3>Ultra-compact</h3><p>Ton allié de voyage idéal.</p></div>
    <div class="why-card"><div class="why-icon">🛡️</div><h3>Céramique protecteur</h3><p>Protège chaque mèche.</p></div>
  </div>
</section>

<section class="reviews-section">
  <div class="section-header">
    <span class="section-tag">Elles l'adorent</span>
    <h2>4.8★ · 2 347 avis</h2>
  </div>
  <div class="reviews-grid">
    <div class="review-card"><div class="stars">★★★★★</div><p>"Je l'emporte partout avec moi, même en voyage d'affaires. Un vrai game-changer !"</p><span>Camille R.</span></div>
    <div class="review-card"><div class="stars">★★★★★</div><p>"Mes cheveux sont lisses en 5 minutes. J'ai enfin trouvé THE lisseur de mon sac."</p><span>Léa M.</span></div>
    <div class="review-card"><div class="stars">★★★★☆</div><p>"Super pratique et joli ! La couleur mauve est magnifique. Livraison rapide."</p><span>Sofia B.</span></div>
  </div>
</section>
`, cartCount(req)));
});

// PRODUCT
app.get('/product', (req, res) => {
  const colors = [
    { name: 'Rose', hex: '#F4A7B9' },
    { name: 'Mauve', hex: '#C3A6D4' },
    { name: 'Noir', hex: '#2C2C2C' },
    { name: 'Or', hex: '#D4AF6A' }
  ];
  const colorSwatches = colors.map((c, i) => `
    <label class="color-radio">
      <input type="radio" name="color" value="${c.name}" ${i===0?'checked':''} onchange="document.getElementById('colorLabel').textContent='${c.name}';document.getElementById('pv1').style.background='${c.hex}'">
      <span class="color-swatch" style="background:${c.hex}" title="${c.name}"></span>
    </label>`).join('');

  const featuresList = product.features.map(f => `<li>${f}</li>`).join('');

  res.send(layout(`
<div class="product-page">
  <div class="breadcrumb"><a href="/">Accueil</a> › Boutique</div>
  <div class="product-layout">
    <div class="product-gallery">
      <div class="main-image">
        <div class="prod-visual-large">
          <div class="pv-bar pv-1" id="pv1" style="background:#F4A7B9"></div>
          <div class="pv-bar pv-2" style="background:#F4A7B9;opacity:0.6"></div>
        </div>
        <div class="image-label">Mini Lisseur Sans Fil 2-en-1</div>
      </div>
    </div>
    <div class="product-info">
      <div class="product-badges">
        <span class="badge badge-promo">-38%</span>
        <span class="badge badge-stock">🔥 Stock limité</span>
      </div>
      <h1 class="product-title">${product.name}</h1>
      <p class="product-subtitle">${product.subtitle}</p>
      <div class="product-rating">
        <span class="stars">★★★★★</span>
        <span class="rating-num">${product.rating}</span>
        <span class="rating-count">(${product.reviews.toLocaleString('fr')} avis)</span>
      </div>
      <div class="product-price">
        <span class="price-current">${product.price.toFixed(2)}€</span>
        <span class="price-was">${product.originalPrice.toFixed(2)}€</span>
        <span class="price-save">Économisez ${(product.originalPrice - product.price).toFixed(2)}€</span>
      </div>
      <form action="/cart/add" method="POST">
        <div class="option-group">
          <label>Couleur : <strong id="colorLabel">Rose</strong></label>
          <div class="color-options">${colorSwatches}</div>
        </div>
        <div class="option-group">
          <label>Quantité</label>
          <div class="qty-selector">
            <button type="button" onclick="const i=document.getElementById('qi');i.value=Math.max(1,+i.value-1)">−</button>
            <input type="number" name="qty" id="qi" value="1" min="1" max="10">
            <button type="button" onclick="const i=document.getElementById('qi');i.value=Math.min(10,+i.value+1)">+</button>
          </div>
        </div>
        <button type="submit" class="btn-primary btn-add">Ajouter au panier — ${product.price.toFixed(2)}€</button>
      </form>
      <div class="trust-badges">
        <div class="trust"><span>🚚</span><p><strong>Livraison gratuite</strong><br>Dès 50€</p></div>
        <div class="trust"><span>🔒</span><p><strong>Paiement sécurisé</strong><br>CB, PayPal</p></div>
        <div class="trust"><span>↩️</span><p><strong>30j satisfait ou remboursé</strong></p></div>
      </div>
      <div class="features-list">
        <h3>Caractéristiques</h3>
        <ul>${featuresList}</ul>
      </div>
    </div>
  </div>
</div>
`, cartCount(req)));
});

// CART ADD
app.post('/cart/add', (req, res) => {
  const { color, qty } = req.body;
  const cart = req.session.cart;
  const existing = cart.find(i => i.color === color);
  if (existing) existing.qty += parseInt(qty) || 1;
  else cart.push({ name: product.name, color, qty: parseInt(qty)||1, price: product.price });
  req.session.cart = cart;
  res.redirect('/cart');
});

// CART
app.get('/cart', (req, res) => {
  const cart = req.session.cart;
  const subtotal = cart.reduce((s, i) => s + i.price * i.qty, 0);
  const shipping = subtotal > 50 ? 0 : 4.99;
  const total = subtotal + shipping;

  const items = cart.length === 0
    ? `<div class="empty-cart"><div class="empty-icon">🛍️</div><h2>Ton panier est vide</h2><a href="/product" class="btn-primary">Voir le produit →</a></div>`
    : `<div class="cart-layout">
        <div class="cart-items">${cart.map((item, i) => `
          <div class="cart-item">
            <div class="cart-item-visual">💇</div>
            <div class="cart-item-info"><h3>${item.name}</h3><p>Couleur : ${item.color} · Qté : ${item.qty}</p></div>
            <div class="cart-item-price">${(item.price * item.qty).toFixed(2)}€</div>
            <form action="/cart/remove" method="POST"><input type="hidden" name="index" value="${i}"><button type="submit" class="remove-btn">✕</button></form>
          </div>`).join('')}
        </div>
        <div class="cart-summary">
          <h2>Récapitulatif</h2>
          <div class="summary-row"><span>Sous-total</span><span>${subtotal.toFixed(2)}€</span></div>
          <div class="summary-row"><span>Livraison</span><span>${shipping === 0 ? 'Gratuite 🎉' : shipping.toFixed(2)+'€'}</span></div>
          <div class="summary-total"><span>Total</span><span>${total.toFixed(2)}€</span></div>
          <a href="/checkout" class="btn-primary" style="display:block;text-align:center;margin-bottom:.75rem">Commander →</a>
          <a href="/product" class="btn-secondary">Continuer mes achats</a>
        </div>
      </div>`;

  res.send(layout(`<div class="page-container"><h1 class="page-title">Mon Panier</h1>${items}</div>`, cartCount(req)));
});

app.post('/cart/remove', (req, res) => {
  req.session.cart.splice(parseInt(req.body.index), 1);
  res.redirect('/cart');
});

// CHECKOUT
app.get('/checkout', (req, res) => {
  if (!req.session.cart.length) return res.redirect('/cart');
  const cart = req.session.cart;
  const subtotal = cart.reduce((s, i) => s + i.price * i.qty, 0);
  const shipping = subtotal > 50 ? 0 : 4.99;
  const total = subtotal + shipping;
  res.send(layout(`
<div class="page-container">
  <h1 class="page-title">Finaliser la commande</h1>
  <div class="checkout-layout">
    <form action="/checkout/confirm" method="POST">
      <div class="form-section">
        <h2>Informations personnelles</h2>
        <div class="form-row">
          <div class="form-group"><label>Prénom *</label><input type="text" name="firstName" required placeholder="Marie"></div>
          <div class="form-group"><label>Nom *</label><input type="text" name="lastName" required placeholder="Dupont"></div>
        </div>
        <div class="form-group"><label>Email *</label><input type="email" name="email" required placeholder="marie@exemple.fr"></div>
      </div>
      <div class="form-section">
        <h2>Adresse de livraison</h2>
        <div class="form-group"><label>Adresse *</label><input type="text" name="address" required placeholder="12 Rue de la Paix"></div>
        <div class="form-row">
          <div class="form-group"><label>Code postal *</label><input type="text" name="zip" required placeholder="75001"></div>
          <div class="form-group"><label>Ville *</label><input type="text" name="city" required placeholder="Paris"></div>
        </div>
      </div>
      <button type="submit" class="btn-primary btn-checkout">Confirmer — ${total.toFixed(2)}€ →</button>
    </form>
    <div class="checkout-summary">
      <h2>Ta commande</h2>
      ${cart.map(i => `<div class="checkout-item"><span>${i.name} ×${i.qty}</span><span>${(i.price*i.qty).toFixed(2)}€</span></div>`).join('')}
      <div class="summary-total"><span>Total</span><span>${total.toFixed(2)}€</span></div>
      <div class="delivery-estimate">📦 Livraison estimée : <strong>8-15 jours ouvrés</strong></div>
    </div>
  </div>
</div>
`, cartCount(req)));
});

app.post('/checkout/confirm', (req, res) => {
  const { firstName, email } = req.body;
  const total = req.session.cart.reduce((s, i) => s + i.price * i.qty, 0);
  const orderRef = 'SB-' + Date.now().toString().slice(-6);
  req.session.cart = [];
  res.send(layout(`
<div class="confirmation-page">
  <div class="confirmation-card">
    <div class="confirm-icon">✨</div>
    <h1>Merci ${firstName} !</h1>
    <p class="confirm-subtitle">Ta commande a bien été reçue.</p>
    <div class="order-ref">Référence : <strong>${orderRef}</strong></div>
    <p class="confirm-email">Confirmation envoyée à <strong>${email}</strong></p>
    <div class="confirm-details">
      <div class="confirm-step"><span class="step-num">1</span><div><strong>Commande reçue</strong><p>Nous préparons ta commande</p></div></div>
      <div class="confirm-step"><span class="step-num">2</span><div><strong>Expédition</strong><p>Ton colis part sous 24-48h</p></div></div>
      <div class="confirm-step"><span class="step-num">3</span><div><strong>Livraison</strong><p>Estimée en 8-15 jours ouvrés</p></div></div>
    </div>
    <a href="/" class="btn-primary">Retour à l'accueil</a>
  </div>
</div>
`));
});

app.listen(PORT, () => console.log(`✅ SilkBar → http://localhost:${PORT}`));
