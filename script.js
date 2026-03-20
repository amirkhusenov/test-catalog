const products = [
  {
    id: 1,
    name: "Arc Floor Lamp",
    category: "Lighting",
    price: 189,
    rating: 4.8,
    description: "Soft ambient glow with a slim sculptural frame.",
    colorA: "#ffbea7",
    colorB: "#f27a56"
  },
  {
    id: 2,
    name: "Linen Loop Chair",
    category: "Furniture",
    price: 420,
    rating: 4.9,
    description: "Comfort-first lounge chair with textured upholstery.",
    colorA: "#d7eadf",
    colorB: "#7cbca3"
  },
  {
    id: 3,
    name: "Pebble Side Table",
    category: "Furniture",
    price: 239,
    rating: 4.6,
    description: "Rounded silhouette that fits compact spaces.",
    colorA: "#eadfd1",
    colorB: "#bda48a"
  },
  {
    id: 4,
    name: "Sierra Wool Throw",
    category: "Textile",
    price: 96,
    rating: 4.7,
    description: "Warm layered texture for modern interiors.",
    colorA: "#f1d8aa",
    colorB: "#db9e4f"
  },
  {
    id: 5,
    name: "Echo Glass Vase",
    category: "Decor",
    price: 78,
    rating: 4.5,
    description: "Minimal translucent vase with hand-finished edge.",
    colorA: "#d8eef1",
    colorB: "#79b5bf"
  },
  {
    id: 6,
    name: "Ridge Pendant",
    category: "Lighting",
    price: 168,
    rating: 4.7,
    description: "Linear pendant for dining tables and kitchen islands.",
    colorA: "#ffddcc",
    colorB: "#d1774f"
  },
  {
    id: 7,
    name: "Frame Wall Mirror",
    category: "Decor",
    price: 155,
    rating: 4.6,
    description: "Clean edge mirror that enlarges bright rooms.",
    colorA: "#d9e3ed",
    colorB: "#91a7c1"
  },
  {
    id: 8,
    name: "Nova Dining Chair",
    category: "Furniture",
    price: 210,
    rating: 4.8,
    description: "Stack-friendly chair with matte powder coating.",
    colorA: "#d2ebe4",
    colorB: "#58a089"
  },
  {
    id: 9,
    name: "Cotton Stripe Set",
    category: "Textile",
    price: 84,
    rating: 4.4,
    description: "Cushion set with balanced neutral stripe rhythm.",
    colorA: "#f3e1be",
    colorB: "#c9a66f"
  },
  {
    id: 10,
    name: "Halo Desk Lamp",
    category: "Lighting",
    price: 112,
    rating: 4.5,
    description: "Adjustable warm light for focused work moments.",
    colorA: "#ffd8c4",
    colorB: "#e08d64"
  },
  {
    id: 11,
    name: "Mono Shelf Unit",
    category: "Furniture",
    price: 360,
    rating: 4.9,
    description: "Modular open shelving with balanced proportions.",
    colorA: "#d5e1d8",
    colorB: "#80a98e"
  },
  {
    id: 12,
    name: "Stone Candle Tray",
    category: "Decor",
    price: 62,
    rating: 4.3,
    description: "Cast tray that grounds decor with subtle depth.",
    colorA: "#e7e2db",
    colorB: "#b5a998"
  }
];

const state = {
  query: "",
  category: "All",
  sort: "featured"
};

const categoryChipsEl = document.getElementById("categoryChips");
const catalogGridEl = document.getElementById("catalogGrid");
const resultsCountEl = document.getElementById("resultsCount");
const searchInputEl = document.getElementById("searchInput");
const sortSelectEl = document.getElementById("sortSelect");
const exploreBtnEl = document.getElementById("exploreBtn");

function money(value) {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    maximumFractionDigits: 0
  }).format(value);
}

function categories() {
  return ["All", ...new Set(products.map((item) => item.category))];
}

function renderChips() {
  if (!categoryChipsEl) {
    return;
  }

  categoryChipsEl.innerHTML = "";

  categories().forEach((category) => {
    const button = document.createElement("button");
    button.className = "chip";
    button.type = "button";
    button.textContent = category;

    if (category === state.category) {
      button.classList.add("active");
    }

    button.addEventListener("click", () => {
      state.category = category;
      renderChips();
      renderProducts();
    });

    categoryChipsEl.appendChild(button);
  });
}

function visibleProducts() {
  const query = state.query.trim().toLowerCase();

  let items = products.filter((item) => {
    const categoryMatch = state.category === "All" || item.category === state.category;

    if (!categoryMatch) {
      return false;
    }

    if (!query) {
      return true;
    }

    const haystack = `${item.name} ${item.description} ${item.category}`.toLowerCase();
    return haystack.includes(query);
  });

  switch (state.sort) {
    case "price-asc":
      items = items.sort((a, b) => a.price - b.price);
      break;
    case "price-desc":
      items = items.sort((a, b) => b.price - a.price);
      break;
    case "rating":
      items = items.sort((a, b) => b.rating - a.rating);
      break;
    default:
      items = items.sort((a, b) => {
        if (b.rating === a.rating) {
          return a.price - b.price;
        }
        return b.rating - a.rating;
      });
      break;
  }

  return items;
}

function renderProducts() {
  if (!catalogGridEl || !resultsCountEl) {
    return;
  }

  const list = visibleProducts();
  const itemText = list.length === 1 ? "item" : "items";
  resultsCountEl.textContent = `${list.length} ${itemText}`;

  if (!list.length) {
    catalogGridEl.innerHTML = `
      <article class="empty-state">
        <h3>No products found</h3>
        <p>Try another keyword or choose a different category.</p>
      </article>
    `;
    return;
  }

  catalogGridEl.innerHTML = list
    .map(
      (item, index) => `
        <article class="product-card" style="animation-delay:${index * 55}ms">
          <div class="card-media" style="background:linear-gradient(130deg, ${item.colorA}, ${item.colorB})"></div>
          <div class="card-meta">
            <span class="badge">${item.category}</span>
            <span class="rating">* ${item.rating.toFixed(1)}</span>
          </div>
          <h3 class="card-title">${item.name}</h3>
          <p class="card-description">${item.description}</p>
          <div class="card-bottom">
            <span class="price">${money(item.price)}</span>
            <button class="mini-btn" type="button">View</button>
          </div>
        </article>
      `
    )
    .join("");
}

function setupControls() {
  if (searchInputEl) {
    searchInputEl.addEventListener("input", (event) => {
      state.query = event.target.value || "";
      renderProducts();
    });
  }

  if (sortSelectEl) {
    sortSelectEl.addEventListener("change", (event) => {
      state.sort = event.target.value;
      renderProducts();
    });
  }

  if (exploreBtnEl && categoryChipsEl) {
    exploreBtnEl.addEventListener("click", () => {
      categoryChipsEl.scrollIntoView({ behavior: "smooth", block: "start" });
    });
  }
}

function setupReveal() {
  const sections = document.querySelectorAll(".reveal");

  if (!sections.length) {
    return;
  }

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) {
          return;
        }

        entry.target.classList.add("show");
        observer.unobserve(entry.target);
      });
    },
    {
      threshold: 0.16
    }
  );

  sections.forEach((section) => observer.observe(section));
}

setupControls();
setupReveal();
renderChips();
renderProducts();
