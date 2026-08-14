const API_URL = "https://dummyjson.com/products";

const grid = document.getElementById("productsGrid");
const statusText = document.getElementById("status");
const searchInput = document.getElementById("searchInput");
const categorySelect = document.getElementById("categorySelect");

let products = [];

async function loadProducts() {
  try {
    const response = await fetch(API_URL);

    if (!response.ok) {
      throw new Error("Could not fetch products");
    }

    const data = await response.json();
    products = data.products || [];

    populateCategories(products);
    renderProducts(products);

    statusText.textContent = `${products.length} products loaded`;
  } catch (error) {
    console.error(error);
    statusText.textContent = "Unable to load products. Check your internet connection.";
    grid.innerHTML = `<div class="empty">Something went wrong while loading the products.</div>`;
  }
}

function populateCategories(items) {
  const categories = [...new Set(items.map(product => product.category))]
    .filter(Boolean)
    .sort();

  categories.forEach(category => {
    const option = document.createElement("option");
    option.value = category;
    option.textContent = formatCategory(category);
    categorySelect.appendChild(option);
  });
}

function formatCategory(category) {
  return category
    .replaceAll("-", " ")
    .replace(/\b\w/g, char => char.toUpperCase());
}

function renderProducts(items) {
  if (!items.length) {
    grid.innerHTML = `<div class="empty">No products found.</div>`;
    return;
  }

  grid.innerHTML = items.map(product => `
    <article class="card">
      <div class="image-wrap">
        <img
          src="${product.thumbnail}"
          alt="${escapeHTML(product.title)}"
          loading="lazy"
        >
      </div>

      <div class="card-body">
        <h2 class="card-title">${escapeHTML(product.title)}</h2>

        <p class="price">
          ⭐ ${product.discountPercentage?.toFixed(2) ?? "0.00"} |
          <strong>$${product.price}</strong>
        </p>

        <p class="meta">Availability: ${formatCategory(product.availability || "In Stock")}</p>
        <p class="meta">Stock Left: ${product.stock ?? "N/A"}</p>
        <p class="meta rating">Reviews: ${product.reviews?.length ?? 0}</p>
      </div>
    </article>
  `).join("");
}

function filterProducts() {
  const search = searchInput.value.trim().toLowerCase();
  const category = categorySelect.value;

  const filtered = products.filter(product => {
    const matchesSearch =
      product.title.toLowerCase().includes(search) ||
      product.description.toLowerCase().includes(search);

    const matchesCategory =
      category === "all" || product.category === category;

    return matchesSearch && matchesCategory;
  });

  renderProducts(filtered);
  statusText.textContent = `${filtered.length} product${filtered.length === 1 ? "" : "s"} found`;
}

function escapeHTML(value) {
  return String(value)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#039;");
}

searchInput.addEventListener("input", filterProducts);
categorySelect.addEventListener("change", filterProducts);

loadProducts();




























