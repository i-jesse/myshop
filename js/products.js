// Product catalogue for Ernest Chemists Limited. Prices are in Ghana cedis (GH₵).
// Each product has an `image` path inside images/products/.
const PRODUCTS = [
  { id: 1,  name: "Paracetamol 500mg Tablets", category: "Pain Relief", price: 8.50,  hue: 140, featured: true,  image: "images/products/paracetamol.jpg", description: "Fast relief from headache, toothache and fever. Pack of 20." },
  { id: 2,  name: "Ibuprofen 400mg Tablets", category: "Pain Relief", price: 16.00, hue: 5,   featured: true, image: "images/products/ibuprofen.jpg", description: "Eases muscle pain, period pain and inflammation. Pack of 24." },
  { id: 3,  name: "Pain Relief Gel 30g", category: "Pain Relief", price: 24.00, hue: 150, featured: true, image: "images/products/pain-gel.jpg", description: "Cooling gel for sore muscles, joints and back pain." },
  { id: 4,  name: "Cough Syrup 100ml", category: "Cold & Flu", price: 19.50, hue: 5,   featured: true,  image: "images/products/cough-syrup.jpg", description: "Soothing syrup that calms dry and chesty coughs." },
  { id: 5,  name: "Cold & Flu Relief Tablets", category: "Cold & Flu", price: 14.00, hue: 140, featured: false, image: "images/products/cold-flu.jpg", description: "Relieves blocked nose, fever and body aches. Pack of 16." },
  { id: 6,  name: "Vitamin C 1000mg", category: "Vitamins", price: 38.00, hue: 35,  featured: true,  image: "images/products/vitamin-c.jpg", description: "Daily immune support. 20 effervescent tablets, orange flavour." },
  { id: 7,  name: "Multivitamin 60 Tablets", category: "Vitamins", price: 68.00, hue: 140, featured: false, image: "images/products/multivitamin.jpg", description: "Essential vitamins and minerals for the whole family." },
  { id: 8,  name: "Zinc 20mg Tablets", category: "Vitamins", price: 29.00, hue: 210, featured: false, image: "images/products/zinc.jpg", description: "Supports immunity and healthy skin. Pack of 30." },
  { id: 18, name: "Omega-3 Fish Oil 90 Capsules", category: "Vitamins", price: 95.00, hue: 210, featured: false, image: "images/products/omega3.jpg", description: "Supports heart, brain and eye health." },
  { id: 9,  name: "ORS Oral Rehydration Salts", category: "Digestive Health", price: 6.00,  hue: 140, featured: true,  image: "images/products/ors.jpg", description: "Replaces fluids and salts lost through diarrhoea. Box of 5 sachets." },
  { id: 10, name: "Antacid Chewable Tablets", category: "Digestive Health", price: 13.00, hue: 210, featured: false, image: "images/products/antacid.jpg", description: "Quick relief from heartburn and indigestion. Pack of 24." },
  { id: 11, name: "Malaria Rapid Test Kit", category: "Malaria & Fever", price: 28.00, hue: 5,   featured: false, image: "images/products/malaria-test.jpg", description: "Home test with results in 15 minutes. Single-use kit." },
  { id: 12, name: "Digital Thermometer", category: "Malaria & Fever", price: 35.00, hue: 5,   featured: true, image: "images/products/thermometer.jpg", description: "Accurate readings in 10 seconds with a clear display." },
  { id: 13, name: "Insect Repellent Lotion", category: "Malaria & Fever", price: 21.00, hue: 35,  featured: false, image: "images/products/repellent.jpg", description: "Long-lasting protection against mosquito bites. 100ml." },
  { id: 14, name: "Antiseptic Solution 200ml", category: "First Aid", price: 17.00, hue: 140, featured: false, image: "images/products/antiseptic.jpg", description: "For cleaning cuts, grazes and minor wounds." },
  { id: 15, name: "Hand Sanitizer 500ml", category: "First Aid", price: 26.00, hue: 5,   featured: true, image: "images/products/sanitizer.jpg", description: "Kills 99.9% of germs. Pump bottle with moisturiser." },
  { id: 16, name: "Adhesive Plasters (100)", category: "First Aid", price: 12.00, hue: 5,   featured: false, image: "images/products/plasters.jpg", description: "Assorted sizes, breathable and skin friendly." },
  { id: 17, name: "Digital Blood Pressure Monitor", category: "First Aid", price: 285.00, hue: 140, featured: false, image: "images/products/bp-monitor.jpg", description: "Automatic upper-arm monitor with memory and pulse reading." },
  { id: 19, name: "Contraceptive", category: "Contraceptives", price: 7.00, hue: 140, featured: false, image: "images/products/p2.jpg", description: "Emergency contraceptive pill taken after unprotected sex to reduce the chance of pregnancy." },
  { id: 19, name: "Contraceptive", category: "Contraceptives", price: 24.00, hue: 120, featured: true, image: "images/products/lydia.jpg", description: "Emergency contraceptive pill taken after unprotected sex to reduce the chance of pregnancy.." },

];

const CATEGORIES = [...new Set(PRODUCTS.map(p => p.category))];

// Optional: put your WhatsApp number here in international format, e.g. "233201234567".
// When it is filled in, a floating "Chat with a pharmacist" button appears on every page.
const WHATSAPP_NUMBER = "";

// The price a customer actually pays (sale price if there is one).
function priceOf(p) { return p.salePrice ?? p.price; }

function formatPrice(n) {
  return "GH₵ " + n.toFixed(2);
}

// Builds the image area for a product card (real image or placeholder).
function productMedia(p) {
  if (p.image) {
    return `<img src="${p.image}" alt="${p.name}">`;
  }
  return `<div class="placeholder" style="--h:${p.hue}" aria-hidden="true">${p.name.charAt(0)}</div>`;
}

function productCard(p) {
  return `
    <article class="card">
      <div class="card-media">${productMedia(p)}${p.salePrice ? `<span class="tag tag-sale">-${Math.round((1 - p.salePrice / p.price) * 100)}%</span>` : p.featured ? '<span class="tag">Best seller</span>' : ""}</div>
      <div class="card-body">
        <p class="card-cat">${p.category}</p>
        <h3 class="card-title">${p.name}</h3>
        <p class="card-desc">${p.description}</p>
        <div class="card-foot">
          <span class="price">${formatPrice(priceOf(p))}${p.salePrice ? `<s class="old-price">${formatPrice(p.price)}</s>` : ""}</span>
          <button class="btn btn-small" data-add="${p.id}">Add to cart</button>
        </div>
      </div>
    </article>`;
}
