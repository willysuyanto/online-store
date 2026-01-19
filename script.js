const API_URL = "https://fakestoreapi.com/products";

const productsEl = document.getElementById("products");
const statusEl = document.getElementById("status");
const form = document.getElementById("product-form");

const idInput = document.getElementById("product-id");
const titleInput = document.getElementById("title");
const priceInput = document.getElementById("price");
const categoryInput = document.getElementById("category");
const descInput = document.getElementById("description");

/* ======================
   READ (GET)
====================== */
async function fetchProducts() {
  statusEl.textContent = "Loading products...";

  const res = await fetch(API_URL);
  const data = await res.json();

  renderProducts(data);
  statusEl.textContent = "";
}

function renderProducts(products) {
  productsEl.innerHTML = products
    .map((p) => `
    <div class="bg-white p-4 rounded shadow">
      <img src="${p.image}" alt="${p.title}" class="w-full h-40 object-contain mb-2 rounded" />
      <h3 class="font-semibold mb-1">${p.title}</h3>
      <p class="text-sm text-gray-600">$${p.price}</p>
      <p class="text-xs text-gray-500 mb-2">${p.category}</p>

      <div class="flex gap-2">
        <button
          onclick="editProduct(${p.id})"
          class="flex-1 bg-yellow-400 text-sm py-1 rounded">
          Edit
        </button>
        <button
          onclick="deleteProduct(${p.id})"
          class="flex-1 bg-red-500 text-white text-sm py-1 rounded">
          Delete
        </button>
      </div>
    </div>`,
    )
    .join("");
}

/* ======================
   CREATE & UPDATE
====================== */
form.addEventListener("submit", async (e) => {
  e.preventDefault();

  const product = {
    title: titleInput.value,
    price: Number(priceInput.value),
    category: categoryInput.value,
    description: descInput.value,
    image: "https://i.pravatar.cc",
  };

  const id = idInput.value;

  statusEl.textContent = id ? "Updating product..." : "Creating product...";

  if (id) {
    // UPDATE
    await fetch(`${API_URL}/${id}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(product),
    });
  } else {
    // CREATE
    await fetch(API_URL, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(product),
    });
  }

  form.reset();
  idInput.value = "";
  alert(id ? "Product updated successfully!" : "Product created successfully!");
  fetchProducts();
});

/* ======================
   EDIT
====================== */
async function editProduct(id) {
  const res = await fetch(`${API_URL}/${id}`);
  const p = await res.json();

  idInput.value = p.id;
  titleInput.value = p.title;
  priceInput.value = p.price;
  categoryInput.value = p.category;
  descInput.value = p.description;

  window.scrollTo({ top: 0, behavior: "smooth" });
}

/* ======================
   DELETE
====================== */
async function deleteProduct(id) {
  if (!confirm("Delete this product?")) return;

  statusEl.textContent = "Deleting product...";

  await fetch(`${API_URL}/${id}`, {
    method: "DELETE",
  });

  fetchProducts();
}

// Init
fetchProducts();
