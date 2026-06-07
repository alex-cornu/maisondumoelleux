/* =============================================
   LA MAISON DU MOELLEUX — app.js
   ============================================= */

// ── CATALOGUE À L'UNITÉ ──
const PRODUITS = [
  {
    id: 'moelleux-choco',
    img: 'https://images.unsplash.com/photo-1606313564200-e75d5e30476c?w=600&q=80',
    badge: '⭐ La star',
    nom: 'Moelleux au Chocolat',
    description: 'Cœur coulant de chocolat noir 70%, croûte délicate. La spécialité qui a tout lancé.',
    prix: 3.50,
    unite: 'pièce',
  },
  {
    id: 'cookie-fondant',
    img: 'https://images.unsplash.com/photo-1499636136210-6f4ee915583e?w=600&q=80',
    badge: '💛 Coup de cœur',
    nom: 'Cookie Fondant',
    description: 'Généreux, plein de pépites de chocolat, moelleux au centre et légèrement croustillant sur les bords.',
    prix: 2.50,
    unite: 'pièce',
  },
  {
    id: 'cookie-classique',
    img: 'https://images.unsplash.com/photo-1558961363-fa8fdf82db35?w=600&q=80',
    badge: '🏆 Classique',
    nom: 'Cookie Classique',
    description: 'Beurre noisette, cassonade et pépites. La recette américaine authentique, croustillante et irrésistible.',
    prix: 2.00,
    unite: 'pièce',
  },
  {
    id: 'mini-muffin',
    img: 'https://images.unsplash.com/photo-1607958996333-41aef7caefaa?w=600&q=80',
    badge: '🫐 Partage',
    nom: 'Mini-Muffins',
    description: 'Bouchées moelleuses aux myrtilles ou aux pépites de chocolat. Parfaits pour partager.',
    prix: 6.50,
    unite: 'boîte de 6',
  },
];

// ── BOITES & LOTS ──
const BOITES = [
  {
    id: 'boite-cookies-6',
    img: 'https://images.unsplash.com/photo-1499636136210-6f4ee915583e?w=400&q=80',
    label: 'Lot cookies',
    nom: 'Boîte 6 Cookies Fondants',
    description: 'Six cookies fondants aux pépites de chocolat, soigneusement emballés. Idéal pour offrir.',
    prix: 13.00,
    prixUnit: 2.50,
    saving: 'Économisez 2 €',
  },
  {
    id: 'boite-cookies-12',
    img: 'https://images.unsplash.com/photo-1558961363-fa8fdf82db35?w=400&q=80',
    label: 'Grand lot',
    nom: 'Boîte 12 Cookies Classiques',
    description: 'Une douzaine de cookies classiques pour régaler toute la famille ou le bureau.',
    prix: 21.00,
    prixUnit: 2.00,
    saving: 'Économisez 3 €',
  },
  {
    id: 'boite-moelleux-4',
    img: 'https://images.unsplash.com/photo-1606313564200-e75d5e30476c?w=400&q=80',
    label: 'Coffret chocolat',
    nom: 'Coffret 4 Moelleux',
    description: 'Quatre moelleux au chocolat en coffret cadeau. La douceur parfaite pour une occasion spéciale.',
    prix: 12.00,
    prixUnit: 3.50,
    saving: 'Économisez 2 €',
  },
  {
    id: 'boite-mixte-10',
    img: 'https://images.unsplash.com/photo-1607958996333-41aef7caefaa?w=400&q=80',
    label: '✨ Best-seller',
    nom: 'Box Mixte 10 pièces',
    description: '2 moelleux + 4 cookies fondants + 4 cookies classiques. La sélection idéale pour découvrir.',
    prix: 22.00,
    prixUnit: null,
    saving: 'Économisez 4 €',
  },
];

// ── ABONNEMENTS ──
const ABONNEMENTS = [
  {
    id: 'abo-mensuel',
    icon: '📦',
    nom: 'Box Mensuelle',
    prix: 28,
    freq: '/ mois',
    description: 'Une belle surprise chaque mois : une sélection de 10 à 12 pièces variées, livrées chez vous.',
    features: [
      '10 à 12 pâtisseries artisanales',
      'Sélection surprise chaque mois',
      'Livraison à domicile incluse',
      'Résiliation sans préavis',
    ],
    popular: false,
  },
  {
    id: 'abo-hebdo',
    icon: '🎁',
    nom: 'Box Hebdomadaire',
    prix: 18,
    freq: '/ semaine',
    description: 'Chaque semaine, 6 à 8 pâtisseries fraîches livrées le vendredi matin pour bien commencer le week-end.',
    features: [
      '6 à 8 pâtisseries par semaine',
      'Toujours frais : livraison le vendredi',
      'Livraison à domicile incluse',
      'Pause possible à tout moment',
    ],
    popular: true,
  },
  {
    id: 'abo-cadeau',
    icon: '🎀',
    nom: 'Box Cadeau 3 mois',
    prix: 75,
    freq: 'une fois',
    description: 'Un cadeau gourmand pour vos proches : 3 mois de box mensuelle prépayée, avec un joli message personnalisé.',
    features: [
      '3 box mensuelles (30–36 pièces)',
      'Carte cadeau personnalisée',
      'Livraison incluse pendant 3 mois',
      'Offre non renouvelable auto.',
    ],
    popular: false,
  },
];

// ── PANIER ──
let panier = {};

function formatPrice(p) {
  return p.toFixed(2).replace('.', ',') + ' €';
}

function getPrixTotal() {
  const modeEl = document.querySelector('input[name="mode"]:checked');
  const livraison = modeEl && modeEl.value === 'livraison' ? 3 : 0;
  const sous_total = Object.values(panier).reduce((s, i) => s + i.prix * i.qty, 0);
  return { sous_total, livraison, total: sous_total + livraison };
}

function majPanier() {
  const cartBody   = document.getElementById('cartBody');
  const cartFooter = document.getElementById('cartFooter');
  const cartCount  = document.getElementById('cartCount');
  const cartTotal  = document.getElementById('cartTotal');

  const items = Object.values(panier).filter(i => i.qty > 0);
  const nb    = items.reduce((s, i) => s + i.qty, 0);
  cartCount.textContent = nb;

  if (items.length === 0) {
    cartBody.innerHTML = '<p class="cart-empty">Votre panier est vide 🍪</p>';
    cartFooter.style.display = 'none';
    return;
  }

  cartBody.innerHTML = items.map(item => `
    <div class="cart-item">
      <img src="${item.img}" alt="${item.nom}" />
      <div class="cart-item-info">
        <strong>${item.nom}</strong>
        <span>${item.qty} × ${formatPrice(item.prix)}</span>
      </div>
      <div class="cart-item-price">${formatPrice(item.prix * item.qty)}</div>
      <button class="cart-item-remove" onclick="retirerDuPanier('${item.id}')">✕</button>
    </div>
  `).join('');

  const { livraison, total } = getPrixTotal();
  if (livraison > 0) {
    cartBody.innerHTML += `<div style="padding:10px 0;font-size:.82rem;color:var(--text-light);border-top:1px solid var(--cream-d);margin-top:8px;">
      Livraison : +${formatPrice(livraison)}</div>`;
  }

  cartFooter.style.display = 'block';
  cartTotal.textContent = formatPrice(total);
}

function ajouterAuPanier(id, source = 'produits') {
  const produit = [...PRODUITS, ...BOITES].find(p => p.id === id);
  if (!produit) return;
  if (!panier[id]) panier[id] = { ...produit, qty: 0 };
  panier[id].qty++;
  majPanier();
  if (source === 'produits') majQtyDisplay(id);

  // Feedback bouton
  const btn = document.querySelector(`[data-add="${id}"]`);
  if (btn) {
    const orig = btn.textContent;
    btn.textContent = '✓ Ajouté !';
    btn.classList.add('added');
    setTimeout(() => { btn.textContent = orig; btn.classList.remove('added'); }, 1300);
  }
  // Pulse cart
  const cb = document.getElementById('cartBtn');
  cb.style.transform = 'scale(1.25)';
  setTimeout(() => cb.style.transform = '', 250);
}

function retirerDuPanier(id) {
  if (panier[id]) { panier[id].qty = 0; delete panier[id]; }
  majPanier();
  majQtyDisplay(id);
}

function majQtyDisplay(id) {
  const el = document.querySelector(`[data-qty="${id}"]`);
  if (el) el.textContent = panier[id] ? panier[id].qty : 0;
}

function changeQty(id, delta) {
  const produit = PRODUITS.find(p => p.id === id);
  if (!panier[id]) panier[id] = { ...produit, qty: 0 };
  panier[id].qty = Math.max(0, panier[id].qty + delta);
  if (panier[id].qty === 0) delete panier[id];
  majPanier();
  majQtyDisplay(id);
}

// ── RENDU PRODUITS ──
function renderProduits() {
  const grid = document.getElementById('produitsGrid');
  grid.innerHTML = PRODUITS.map(p => `
    <div class="card" data-id="${p.id}">
      <div class="card-img">
        <img src="${p.img}" alt="${p.nom}" loading="lazy" />
        <div class="card-img-overlay"></div>
        <span class="card-badge-img">${p.badge}</span>
      </div>
      <div class="card-body">
        <h3>${p.nom}</h3>
        <p>${p.description}</p>
        <div class="card-footer">
          <div class="card-price">${formatPrice(p.prix)} <small>/ ${p.unite}</small></div>
          <div class="qty-control">
            <button onclick="changeQty('${p.id}', -1)">−</button>
            <span data-qty="${p.id}">0</span>
            <button onclick="changeQty('${p.id}', +1)">+</button>
          </div>
        </div>
        <button class="add-btn" data-add="${p.id}" onclick="ajouterAuPanier('${p.id}', 'produits')">
          + Ajouter au panier
        </button>
      </div>
    </div>
  `).join('');
  animateOnScroll('.card');
}

// ── RENDU BOITES ──
function renderBoites() {
  const grid = document.getElementById('boitesGrid');
  grid.innerHTML = BOITES.map(b => `
    <div class="boite-card" data-id="${b.id}">
      <div class="boite-img">
        <img src="${b.img}" alt="${b.nom}" loading="lazy" />
      </div>
      <div class="boite-body">
        <span class="boite-label">${b.label}</span>
        <h3>${b.nom}</h3>
        <p>${b.description}</p>
        <div class="boite-footer">
          <div>
            <div class="boite-price">${formatPrice(b.prix)} <small>${b.prixUnit ? `(${formatPrice(b.prixUnit)} / pièce)` : ''}</small></div>
            <div class="boite-saving">${b.saving}</div>
          </div>
          <button class="boite-add" data-add="${b.id}" onclick="ajouterAuPanier('${b.id}', 'boites')">
            Ajouter
          </button>
        </div>
      </div>
    </div>
  `).join('');
  animateOnScroll('.boite-card');
}

// ── RENDU ABONNEMENTS ──
function renderAbonnements() {
  const grid = document.getElementById('abonnementGrid');
  grid.innerHTML = ABONNEMENTS.map(a => `
    <div class="abo-card${a.popular ? ' popular' : ''}">
      ${a.popular ? '<span class="abo-popular-badge">⭐ Préféré</span>' : ''}
      <div class="abo-icon">${a.icon}</div>
      <h3>${a.nom}</h3>
      <div class="abo-price">
        <strong>${formatPrice(a.prix)}</strong>
        <span>${a.freq}</span>
      </div>
      <p>${a.description}</p>
      <ul class="abo-features">
        ${a.features.map(f => `<li>${f}</li>`).join('')}
      </ul>
      <button class="abo-btn" onclick="demanderAbonnement('${a.id}')">
        Je m'abonne →
      </button>
    </div>
  `).join('');
  animateOnScroll('.abo-card');
}

function demanderAbonnement(id) {
  const abo = ABONNEMENTS.find(a => a.id === id);
  const subject = encodeURIComponent(`Abonnement — ${abo.nom}`);
  const body = encodeURIComponent(
    `Bonjour,\n\nJe souhaite souscrire à l'abonnement suivant :\n\n` +
    `🎁 ${abo.nom} — ${formatPrice(abo.prix)} ${abo.freq}\n\n` +
    `Merci de me contacter pour finaliser mon abonnement.\n\nCordialement,`
  );
  window.location.href = `mailto:contact@maisondumoelleux.fr?subject=${subject}&body=${body}`;
}

// ── DRAWER PANIER ──
function toggleCart() {
  document.getElementById('cartDrawer').classList.toggle('open');
  document.getElementById('cartOverlay').classList.toggle('open');
  const open = document.getElementById('cartDrawer').classList.contains('open');
  document.body.style.overflow = open ? 'hidden' : '';
}

// ── CHECKOUT ──
function openCheckout() {
  if (Object.keys(panier).length === 0) { alert('Votre panier est vide !'); return; }
  document.getElementById('cartDrawer').classList.remove('open');
  document.getElementById('cartOverlay').classList.remove('open');
  document.body.style.overflow = '';

  const minDate = new Date();
  minDate.setDate(minDate.getDate() + 2);
  document.getElementById('clientDate').min = minDate.toISOString().split('T')[0];
  document.getElementById('clientDate').value = minDate.toISOString().split('T')[0];

  majRecap();
  document.getElementById('checkoutOverlay').classList.add('open');
}

function closeCheckout() {
  document.getElementById('checkoutOverlay').classList.remove('open');
}

function toggleAdresse() {
  const mode = document.querySelector('input[name="mode"]:checked').value;
  document.getElementById('adresseGroup').style.display = mode === 'livraison' ? 'block' : 'none';
  majRecap(); majPanier();
}

function majRecap() {
  const items = Object.values(panier).filter(i => i.qty > 0);
  const { sous_total, livraison, total } = getPrixTotal();
  const lignes = items.map(i => `
    <div style="display:flex;justify-content:space-between;">
      <span>${i.qty}× ${i.nom}</span><strong>${formatPrice(i.prix * i.qty)}</strong>
    </div>`).join('');
  document.getElementById('recapitulatif').innerHTML = `
    <strong style="display:block;margin-bottom:8px;">Récapitulatif :</strong>
    ${lignes}
    ${livraison > 0 ? `<div style="display:flex;justify-content:space-between;margin-top:6px;"><span>Livraison</span><strong>+${formatPrice(livraison)}</strong></div>` : ''}
    <div style="display:flex;justify-content:space-between;margin-top:10px;padding-top:10px;border-top:1px solid var(--cream-d);">
      <span>Total</span><strong style="color:var(--caramel);font-size:1.1rem;">${formatPrice(total)}</strong>
    </div>`;
}

function validerCommande() {
  const nom    = document.getElementById('clientNom').value.trim();
  const email  = document.getElementById('clientEmail').value.trim();
  const date   = document.getElementById('clientDate').value;
  const cren   = document.getElementById('clientCreneau').value;
  const tel    = document.getElementById('clientTel').value.trim();
  const modeEl = document.querySelector('input[name="mode"]:checked');
  const mode   = modeEl ? modeEl.value : 'retrait';
  const adresse = document.getElementById('clientAdresse').value.trim();
  const msg    = document.getElementById('clientMessage').value.trim();

  if (!nom)   { alert('Merci de renseigner votre nom.'); return; }
  if (!email || !email.includes('@')) { alert('Email invalide.'); return; }
  if (!date)  { alert('Veuillez choisir une date.'); return; }
  if (mode === 'livraison' && !adresse) { alert('Merci de renseigner votre adresse.'); return; }

  const items = Object.values(panier).filter(i => i.qty > 0);
  const { livraison, total } = getPrixTotal();
  const dateFmt = new Date(date).toLocaleDateString('fr-FR', { weekday:'long', day:'numeric', month:'long', year:'numeric' });
  const modeLbl = mode === 'retrait' ? 'Retrait gratuit à Saint-Malo' : `Livraison (+3 €) — ${adresse}`;
  const lignes  = items.map(i => `  • ${i.qty}x ${i.nom} = ${formatPrice(i.prix * i.qty)}`).join('\n');

  const body = `Bonjour La Maison du Moelleux,\n\nJe souhaite passer la commande suivante :\n\n${lignes}\n${livraison > 0 ? `  • Livraison : +${formatPrice(livraison)}\n` : ''}TOTAL : ${formatPrice(total)}\n\nMode : ${modeLbl}\nDate : ${dateFmt}\nCréneau : ${cren}\n${tel ? `Téléphone : ${tel}\n` : ''}${msg ? `Message : ${msg}\n` : ''}\nMerci de confirmer la commande.\n\nCordialement,\n${nom}`;
  const subject = `Commande — ${nom} — ${dateFmt}`;
  window.location.href = `mailto:contact@maisondumoelleux.fr?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;

  closeCheckout();
  document.getElementById('confirmNom').textContent = nom.split(' ')[0];
  document.getElementById('confirmOverlay').classList.add('open');

  panier = {};
  majPanier();
}

function closeConfirm() {
  document.getElementById('confirmOverlay').classList.remove('open');
}

// ── ANIMATIONS SCROLL ──
function animateOnScroll(selector) {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry, i) => {
      if (entry.isIntersecting) {
        setTimeout(() => entry.target.classList.add('visible'), i * 100);
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.08 });
  document.querySelectorAll(selector).forEach(el => observer.observe(el));
}

// ── HEADER SCROLL ──
window.addEventListener('scroll', () => {
  document.getElementById('header').classList.toggle('scrolled', window.scrollY > 20);
});

// ── INIT ──
document.addEventListener('DOMContentLoaded', () => {
  renderProduits();
  renderBoites();
  renderAbonnements();
  majPanier();
});
