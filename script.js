const API_URL = "https://fakestoreapi.com/products";

const productsEl = document.getElementById("products");
const statusEl = document.getElementById("status");
const form = document.getElementById("product-form");

const idInput = document.getElementById("product-id");
const titleInput = document.getElementById("title");
const priceInput = document.getElementById("price");
const categoryInput = document.getElementById("category");
const descInput = document.getElementById("description");


// Debounced search input handler
const searchInput = document.getElementById("search-input");

let debounceTimeout;
searchInput.addEventListener("input", function () {
    clearTimeout(debounceTimeout);
    debounceTimeout = setTimeout(async () => {
        console.log("Mengetik tapi debounce aktif...");
        const query = searchInput.value.trim().toLowerCase();
        statusEl.textContent = "Searching...";
        // add logic to fetch and filter products based on query
        const res = await fetch(API_URL);
        const data = await res.json();

        const filteredProducts = data.filter((p) => p.title.toLowerCase().includes(query.toLowerCase()));
        renderProducts(filteredProducts);
        statusEl.textContent = "";
    }, 1000);
});

/* ======================
   READ (GET)
====================== */
async function fetchProducts() {
  statusEl.textContent = "";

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
      <p class="text-sm text-gray-600">${p.price}</p>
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
   price: priceInput.value,
   category: categoryInput.value,
   description: descInput.value,
   image: "https://i.pravatar.cc",
  };

  const id = idInput.value;

  statusEl.textContent = id ? "Updating product..." : "Creating product...";

  if (id) {
    // UPDATE
    const result = await fetch(`${API_URL}/${id}`, {
      method: "PUT",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(product),
    });

    if (result.ok) {
      alert("Product updated successfully!");
      fetchProducts();
    }
  } else {
    // CREATE
    const result = await fetch(API_URL, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(product),
    });
    
    if (result.ok) {
      alert("Product created successfully!");
      fetchProducts();
    }
  }

  form.reset();
  idInput.value = "";
});

/* ======================
   EDIT
====================== */
async function editProduct(id) {
  const res = await fetch(`${API_URL}/${id}`);
  const p = await res.json();

  // Fill form with product data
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

  const result = await fetch(`${API_URL}/${id}`, {
    method: "DELETE",
  });

  if (result.ok) { 
    alert("Product deleted successfully!");
    fetchProducts();
  }

}

// Init
fetchProducts();
