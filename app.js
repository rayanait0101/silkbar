const express = require('express');
const session = require('express-session');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 3000;

// Config
app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));
app.use(express.static(path.join(__dirname, 'public')));
app.use(express.urlencoded({ extended: true }));
app.use(express.json());
app.use(session({
  secret: 'silkbar-secret-key-2024',
  resave: false,
  saveUninitialized: true,
  cookie: { maxAge: 24 * 60 * 60 * 1000 }
}));

// Produit unique
const product = {
  id: 1,
  name: 'Mini Lisseur Sans Fil 2-en-1',
  subtitle: 'Lisse & Boucle en quelques secondes',
  price: 79.99,
  originalPrice: 129.99,
  aliexpressPrice: 28.99,
  aliexpressUrl: 'https://fr.aliexpress.com/item/1005011743169837.html',
  rating: 4.8,
  reviews: 2347,
  sold: '10k+',
  colors: [
    { name: 'Rose', hex: '#F4A7B9', code: 'rose' },
    { name: 'Mauve', hex: '#C3A6D4', code: 'mauve' },
    { name: 'Noir', hex: '#2C2C2C', code: 'noir' },
    { name: 'Or', hex: '#D4AF6A', code: 'or' }
  ],
  images: [
    'https://ae01.alicdn.com/kf/S1e2b3c4d5e6f7a8b9c0d1e2f3a4b5c6d.jpg'
  ],
  features: [
    '🔋 Sans fil — Liberté totale de mouvement',
    '🔥 Température constante 180°C',
    '💇 2-en-1 : lisse ET boucle',
    '⚡ Prêt en 30 secondes',
    '✈️ Format voyage ultra-compact',
    '🛡️ Revêtement céramique protecteur'
  ],
  description: `Le Mini Lisseur Sans Fil 2-en-1 révolutionne ta routine capillaire. Sans câble, sans contrainte — lisse ou boucle tes cheveux n'importe où, n'importe quand. Sa technologie à température constante protège tes cheveux des dommages thermiques tout en garantissant un résultat parfait à chaque utilisation.`,
  delivery: 'Livraison gratuite en 8-15 jours ouvrés',
  guarantee: 'Satisfait ou remboursé 30 jours'
};

// Middleware panier
app.use((req, res, next) => {
  if (!req.session.cart) req.session.cart = [];
  res.locals.cartCount = req.session.cart.reduce((sum, item) => sum + item.qty, 0);
  next();
});

// Routes
app.get('/', (req, res) => {
  res.render('index', { product });
});

app.get('/product', (req, res) => {
  res.render('product', { product, success: req.query.added });
});

app.post('/cart/add', (req, res) => {
  const { color, qty } = req.body;
  const quantity = parseInt(qty) || 1;
  const cart = req.session.cart;
  const existing = cart.find(i => i.color === color);
  if (existing) {
    existing.qty += quantity;
  } else {
    cart.push({ productId: product.id, name: product.name, color, qty: quantity, price: product.price });
  }
  req.session.cart = cart;
  res.redirect('/cart');
});

app.get('/cart', (req, res) => {
  const cart = req.session.cart;
  const subtotal = cart.reduce((sum, item) => sum + item.price * item.qty, 0);
  const shipping = subtotal > 50 ? 0 : 4.99;
  const total = subtotal + shipping;
  res.render('cart', { cart, subtotal, shipping, total, product });
});

app.post('/cart/remove', (req, res) => {
  const { index } = req.body;
  req.session.cart.splice(parseInt(index), 1);
  res.redirect('/cart');
});

app.get('/checkout', (req, res) => {
  if (!req.session.cart.length) return res.redirect('/cart');
  const cart = req.session.cart;
  const subtotal = cart.reduce((sum, item) => sum + item.price * item.qty, 0);
  const shipping = subtotal > 50 ? 0 : 4.99;
  const total = subtotal + shipping;
  res.render('checkout', { cart, subtotal, shipping, total });
});

app.post('/checkout/confirm', (req, res) => {
  const { firstName, lastName, email, address, city, zip } = req.body;
  const cart = req.session.cart;
  const total = cart.reduce((sum, item) => sum + item.price * item.qty, 0);

  // Ici tu passes manuellement la commande sur AliExpress
  const orderRef = 'SB-' + Date.now().toString().slice(-6);
  req.session.lastOrder = { orderRef, firstName, email, total, cart };
  req.session.cart = [];

  res.render('confirmation', {
    orderRef,
    firstName,
    email,
    total,
    aliexpressUrl: product.aliexpressUrl
  });
});

app.listen(PORT, () => {
  console.log(`✅ SilkBar en ligne → http://localhost:${PORT}`);
});
