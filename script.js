var toggleOpen = document.getElementById("toggleOpen");
var toggleClose = document.getElementById("toggleClose");
var collapseMenu = document.getElementById("collapseMenu");

toggleOpen.addEventListener("click", () => {
  collapseMenu.classList.add("show");
});

toggleClose.addEventListener("click", () => {
  collapseMenu.classList.remove("show");
});



document.querySelector(".mega-parent").addEventListener("click", (e) => {
  if (window.innerWidth < 992) {
    e.preventDefault();
    document.querySelector(".mega-dropdown").classList.toggle("show");
  }
});











/* =========================
   Phrase Slider
========================= */
const phrases = [
  "Welcome To Kiki Koala Cafe",
  "Perfect Gifts for Kids",
  "Best Price In The Market",
  "Soft Plushies Await",
  "Discover Cute Clothing"
];

let x = 0;
const textEl = document.getElementById("sliderText");

setInterval(() => {

  textEl.style.opacity = 0;

  setTimeout(() => {
    x = (x + 1) % phrases.length;
    textEl.textContent = phrases[x];
    textEl.style.opacity = 1;
  }, 300);

}, 2500);


/* =========================
   Mobile Menu Toggle
========================= */

const mobile = document.getElementById("mobileMenu");

document.getElementById("menuOpen").onclick = () => {
  mobile.classList.add("show");
};

document.getElementById("menuClose").onclick = () => {
  mobile.classList.remove("show");
};












// INFINITE CAROUSEL JV STARTS HERE
window.addEventListener("DOMContentLoaded", () => {
  const track = document.getElementById("slideTrack");
  const slides = Array.from(track.children);

  // Clone all slides and append to the track
  slides.forEach(slide => {
    const clone = slide.cloneNode(true);
    track.appendChild(clone);
  });

  // Calculate dynamic animation width
  let totalWidth = 0;
  slides.forEach(s => {
    totalWidth += s.getBoundingClientRect().width;
  });

  track.style.width = totalWidth * 2 + "px";   // track needs x2 width

  // Set animation duration based on width (smooth timing)
  const duration = totalWidth / 50; // speed factor
  track.style.animationDuration = duration + "s";
});
// INFINITE CAROUSEL JV ENDS HERE










document.querySelectorAll('.btn-action').forEach(btn => {
  btn.addEventListener('click', () => {
    btn.classList.toggle('active');
  });
});












// OPEN DETAIL SECTION
const products = [
  {
    name: "Bubble Pop Sneakers",
    price: "$49.99",
    short: "Lightweight and playful — perfect for daily adventures.",
    long: "These sneakers are made with soft breathable mesh, cushioned support, and colorful accents for a playful look.",
    image: "https://images.pexels.com/photos/2529148/pexels-photo-2529148.jpeg?auto=compress&cs=tinysrgb&w=600"
  },
  {
    name: "Neon Glide High-Top",
    price: "$59.99",
    short: "Vintage high-top design with premium comfort.",
    long: "Features padded ankle support, retro styling, and a durable rubber outsole.",
    image: "https://images.pexels.com/photos/1598505/pexels-photo-1598505.jpeg?auto=compress&cs=tinysrgb&w=600"
  },
  {
    name: "Trail Spark Hiker",
    price: "$69.99",
    short: "Rugged hiking shoes for outdoor lovers.",
    long: "Water-resistant shell, strong grip sole, and long-lasting durability.",
    image: "https://images.pexels.com/photos/1124465/pexels-photo-1124465.jpeg?auto=compress&cs=tinysrgb&w=600"
  },
  {
    name: "Cloud Dash Runner",
    price: "$54.99",
    short: "Breathable running shoes with responsive foam.",
    long: "Perfect for gym workouts, city running, and long walks.",
    image: "https://images.pexels.com/photos/4492048/pexels-photo-4492048.jpeg?auto=compress&cs=tinysrgb&w=600"
  }
];

const productList = document.getElementById("productList");

// FUNCTION — Render product cards
function loadProducts() {
  products.forEach((p, i) => {
    const col = document.createElement("div");
    col.className = "col-12 col-sm-6 col-lg-3";

    col.innerHTML = `
      <div class="product-card" data-id="${i}">
        <div class="product-image-wrap">
          <img src="${p.image}" alt="${p.name}">
        </div>
        <h4 class="product-title">${p.name}</h4>
        <p class="product-desc">${p.short}</p>
        <strong>${p.price}</strong>
      </div>
    `;

    productList.appendChild(col);
  });
}

loadProducts();  // LOAD PRODUCTS 🔥


// MODAL FUNCTIONALITY
const modal = new bootstrap.Modal(document.getElementById("productModal"));

document.addEventListener("click", (e) => {
  const card = e.target.closest(".product-card");
  if (!card) return;

  const product = products[card.dataset.id];

  document.getElementById("modalProductImage").src = product.image;
  document.getElementById("modalProductTitle").textContent = product.name;
  document.getElementById("modalProductSubtitle").textContent = product.short;
  document.getElementById("modalProductPrice").textContent = product.price;
  document.getElementById("modalProductDescription").textContent = product.long;

  modal.show();
});


















